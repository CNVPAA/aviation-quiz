import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { questions, TOTAL_QUESTIONS } from "./questions";
import { AircraftByMedal } from "./aircraft";
import { isFirebaseConfigured, saveResult, subscribeLeaderboard } from "./firebase";
import "./styles.css";

const LEGAL_CONSENT_VERSION = "2026-05-30-habeas-data-ai-disclaimer";

function getMedal(score, total = TOTAL_QUESTIONS) {
  const percent = Math.round((score / total) * 10000) / 100;
  if (score === total) {
    return {
      key: "gold",
      label: "Oro · Boeing 747-8",
      aircraft: "Boeing 747-8",
      message: "Resultado perfecto. Dominio sobresaliente del módulo.",
      color: "gold"
    };
  }
  if (percent >= 90) {
    return {
      key: "silver",
      label: "Plata · Cirrus Vision Jet",
      aircraft: "Cirrus Vision Jet",
      message: "Nivel muy alto. Hay criterio aeronáutico, pero todavía no es 100%.",
      color: "silver"
    };
  }
  if (percent >= 80) {
    return {
      key: "bronze",
      label: "Bronce · Cessna 152",
      aircraft: "Cessna 152",
      message: "Buen nivel base. Ya hay fundamentos, pero toca reforzar antes de avanzar.",
      color: "bronze"
    };
  }
  return {
    key: "paper",
    label: "Avión de papel · En entrenamiento",
    aircraft: "Avión de papel",
    message: "Todavía no alcanzas medalla. No maquilles el resultado: vuelve al módulo y repite con calma.",
    color: "paper"
  };
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function App() {
  const [name, setName] = useState("");
  const [group, setGroup] = useState("");
  const [started, setStarted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveMode, setSaveMode] = useState(null);
  const [finalDurationMs, setFinalDurationMs] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);
  const [showReview, setShowReview] = useState(false);
  const [legalAccepted, setLegalAccepted] = useState(false);
  const startRef = useRef(null);

  useEffect(() => {
    return subscribeLeaderboard(setLeaderboard);
  }, []);

  const score = answers.filter((a) => a.correct).length;
  const percent = Math.round((score / TOTAL_QUESTIONS) * 10000) / 100;
  const medal = getMedal(score);
  const activeQuestions = quizQuestions.length ? quizQuestions : questions;
  const q = activeQuestions[current];
  const visibleTerms = (q?.terms || []).filter((term) => {
    return !q.question.toLowerCase().includes(term.toLowerCase());
  });
  const durationMs = finished ? finalDurationMs : started ? Date.now() - (startRef.current || Date.now()) : 0;

  const topicStats = useMemo(() => {
    const map = new Map();
    answers.forEach((a) => {
      const item = map.get(a.topic) || { total: 0, correct: 0 };
      item.total += 1;
      if (a.correct) item.correct += 1;
      map.set(a.topic, item);
    });
    return Array.from(map, ([topic, value]) => ({ topic, ...value }));
  }, [answers]);

  function shuffleQuestion(question) {
    const shuffled = question.options
      .map((option, originalIndex) => ({ option, originalIndex }))
      .sort(() => Math.random() - 0.5);

    return {
      ...question,
      options: shuffled.map((item) => item.option),
      answer: shuffled.findIndex((item) => item.originalIndex === question.answer)
    };
  }

  function startQuiz(event) {
    event.preventDefault();
    const clean = name.trim();
    if (!clean || !legalAccepted) return;
    setQuizQuestions(questions.map(shuffleQuestion));
    setStarted(true);
    startRef.current = Date.now();
  }

  function choose(index) {
    if (selected !== null) return;
    setSelected(index);
  }

  async function next() {
    if (selected === null) return;
    const correct = selected === q.answer;
    const nextAnswers = [
      ...answers,
      {
        id: q.id,
        topic: q.topic,
        question: q.question,
        selected,
        correct,
        correctAnswer: q.answer,
        explanation: q.explanation,
        options: q.options
      }
    ];
    setAnswers(nextAnswers);

    if (current === TOTAL_QUESTIONS - 1) {
      setFinished(true);
      const finalScore = nextAnswers.filter((a) => a.correct).length;
      const finalPercent = Math.round((finalScore / TOTAL_QUESTIONS) * 10000) / 100;
      const finalMedal = getMedal(finalScore);
      const finalDuration = Date.now() - startRef.current;
      setFinalDurationMs(finalDuration);
      try {
        const response = await saveResult({
          name: name.trim(),
          group: group.trim(),
          score: finalScore,
          total: TOTAL_QUESTIONS,
          percent: finalPercent,
          medal: finalMedal.key,
          durationMs: finalDuration,
          legalConsentAccepted: true,
          legalConsentVersion: LEGAL_CONSENT_VERSION
        });
        setSaveMode(response.mode);
        setSaved(true);
      } catch (error) {
        console.error(error);
        setSaveMode("error");
        setSaved(false);
      }
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  }

  function restart() {
    setStarted(false);
    setQuizQuestions([]);
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
    setSaved(false);
    setSaveMode(null);
    setFinalDurationMs(0);
    setShowReview(false);
    startRef.current = null;
  }

  if (!started) {
    return (
      <main className="page landing">
        <section className="heroCard">
          <div className="heroText">
            <p className="eyebrow">Aviación básica · Primer módulo</p>
            <h1>Quiz interactivo de fundamentos de vuelo</h1>
            <p className="lead">
              101 preguntas reescritas con términos técnicos en inglés y español. Responde una por una, recibe retroalimentación inmediata y compite en el ranking.
            </p>
            <div className="medalRules">
              <span><b>Avión de papel</b> &lt; 80%</span>
              <span><b>Bronce</b> 80%–89.99%</span>
              <span><b>Plata</b> 90%–99.99%</span>
              <span><b>Oro</b> 100%</span>
            </div>
          </div>
          <form className="startBox" onSubmit={startQuiz}>
            <AircraftByMedal medal="gold" className="heroPlane" />
            <label>
              Nombre del participante
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Ej. Camilo" required />
            </label>
            <label>
              Grupo o curso <small>(opcional)</small>
              <input value={group} onChange={(e) => setGroup(e.target.value)} maxLength={40} placeholder="Ej. Paipa · Grupo 1" />
            </label>
            <label className="consentBox">
              <input
                type="checkbox"
                checked={legalAccepted}
                onChange={(e) => setLegalAccepted(e.target.checked)}
                required
              />
              <span>
                Autorizo de manera previa, expresa e informada el tratamiento de mis datos personales suministrados en este formulario y generados durante el quiz, incluyendo nombre, grupo, puntaje, porcentaje, medalla, tiempo y fecha, con la finalidad de registrar mi participación, calcular resultados y publicar mi posición en el ranking del juego. Entiendo que este quiz es una herramienta recreativa y de entrenamiento informal, no constituye formación aeronáutica oficial, certificación académica ni asesoría operacional. También acepto que las preguntas, respuestas y explicaciones pueden contener errores, imprecisiones o no estar plenamente ajustadas a la realidad, por haber sido elaboradas o asistidas con inteligencia artificial, y que no deben usarse para tomar decisiones reales de vuelo, mantenimiento, instrucción o seguridad operacional.
              </span>
            </label>
            <button className="primaryButton" type="submit" disabled={!legalAccepted}>Iniciar evaluación</button>
            <p className="statusNote">
              Ranking: {isFirebaseConfigured ? "global con Firebase" : "local en este navegador hasta configurar Firebase"}.
            </p>
          </form>
        </section>
      </main>
    );
  }

  if (finished) {
    return (
      <main className="page">
        <section className={`resultCard ${medal.key}`}>
          <div>
            <p className="eyebrow">Resultado final</p>
            <h1>{score}/{TOTAL_QUESTIONS}</h1>
            <p className="lead">{percent}% de cumplimiento · {medal.label}</p>
            <p className="resultMessage">{medal.message}</p>
            <div className="resultGrid">
              <div><span>Participante</span><b>{name.trim()}</b></div>
              <div><span>Tiempo</span><b>{formatTime(durationMs)}</b></div>
              <div><span>Guardado</span><b>{saved ? (saveMode === "firebase" ? "Firebase" : "Local") : "Pendiente"}</b></div>
            </div>
            {saveMode === "error" && <p className="warning">No se pudo guardar en Firebase. Revisa variables y reglas. El quiz sí funcionó.</p>}
            <div className="actions">
              <button className="primaryButton" onClick={restart}>Nuevo participante</button>
              <button className="secondaryButton" onClick={() => setShowReview(!showReview)}>{showReview ? "Ocultar repaso" : "Ver repaso"}</button>
            </div>
          </div>
          <AircraftByMedal medal={medal.key} className="resultPlane" />
        </section>

        <section className="leaderboardCard">
          <div className="sectionTitle">
            <div>
              <p className="eyebrow">Tabla de posiciones</p>
              <h2>Mejores puntajes</h2>
            </div>
            <span className="pill">{isFirebaseConfigured ? "Global" : "Local"}</span>
          </div>
          <Leaderboard rows={leaderboard} />
        </section>

        {showReview && (
          <section className="reviewGrid">
            <div className="reviewCard">
              <h2>Resumen por tema</h2>
              {topicStats.map((item) => (
                <div className="topicRow" key={item.topic}>
                  <div><b>{item.topic}</b><span>{item.correct}/{item.total}</span></div>
                  <progress max={item.total} value={item.correct}></progress>
                </div>
              ))}
            </div>
            <div className="reviewCard">
              <h2>Preguntas para repasar</h2>
              <div className="answersScroll">
                {answers.map((a, index) => (
                  <div className={`answerItem ${a.correct ? "ok" : "bad"}`} key={a.id}>
                    <b>{index + 1}. {a.question}</b>
                    {!a.correct && <p>Correcta: {a.options[a.correctAnswer]}</p>}
                    <small>{a.explanation}</small>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    );
  }

  const isCorrect = selected === q.answer;
  const progress = Math.round(((current + (selected !== null ? 1 : 0)) / TOTAL_QUESTIONS) * 10000) / 100;

  return (
    <main className="page quizPage">
      <aside className="sidePanel">
        <div className="logoBlock"><span>✈</span><div><p className="eyebrow">Piloto estudiante</p><h2>{name.trim()}</h2></div></div>
        <div className="statGrid">
          <div><span>Pregunta</span><b>{current + 1}/{TOTAL_QUESTIONS}</b></div>
          <div><span>Aciertos</span><b>{score}</b></div>
          <div><span>Avance</span><b>{progress}%</b></div>
        </div>
        <progress className="mainProgress" max={100} value={progress}></progress>
        <div className="thresholds">
          <p><b>Avión de papel</b> &lt; 80%</p>
          <p><b>Bronce · Cessna 152</b> 80%–89.99%</p>
          <p><b>Plata · Cirrus Vision Jet</b> 90%–99.99%</p>
          <p><b>Oro · Boeing 747-8</b> 100%</p>
        </div>
        <button className="secondaryButton full" onClick={restart}>Reiniciar</button>
      </aside>

      <section className="questionCard">
        <div className="questionTop">
          <div><p className="eyebrow">{q.topic}</p><h1>{q.question}</h1></div>
          <span className="pill">{formatTime(durationMs)}</span>
        </div>
        {visibleTerms.length > 0 && (
          <div className="termsBox">
            {visibleTerms.map((term) => <span key={term}>{term}</span>)}
          </div>
        )}
        <div className="optionsGrid">
          {q.options.map((option, index) => {
            const reveal = selected !== null;
            const className = reveal && index === q.answer ? "option correct" : reveal && index === selected ? "option wrong" : "option";
            return (
              <button key={option} className={className} onClick={() => choose(index)} disabled={reveal}>
                <span>{String.fromCharCode(65 + index)}</span>{option}
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <div className={`feedback ${isCorrect ? "correct" : "wrong"}`}>
            <h2>{isCorrect ? "Correcto" : "Incorrecto"}</h2>
            <p>{q.explanation}</p>
            <button className="primaryButton" onClick={next}>{current === TOTAL_QUESTIONS - 1 ? "Ver resultado final" : "Siguiente pregunta"}</button>
          </div>
        )}
      </section>
    </main>
  );
}

function Leaderboard({ rows }) {
  if (!rows.length) {
    return <p className="empty">Aún no hay resultados guardados.</p>;
  }
  return (
    <div className="tableWrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Puntaje</th>
            <th>%</th>
            <th>Medalla</th>
            <th>Tiempo</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const medal = getMedal(row.score, row.total || TOTAL_QUESTIONS);
            return (
              <tr key={row.id || `${row.name}-${index}`}>
                <td>{index + 1}</td>
                <td><b>{row.name}</b>{row.group ? <small>{row.group}</small> : null}</td>
                <td>{row.score}/{row.total || TOTAL_QUESTIONS}</td>
                <td>{row.percent}%</td>
                <td>{medal.label}</td>
                <td>{formatTime(row.durationMs || 0)}</td>
                <td>{row.createdAt ? new Date(row.createdAt).toLocaleDateString("es-CO") : "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
