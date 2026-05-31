import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
  limit
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

export const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean);

let app = null;
let db = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

const LOCAL_KEY = "aviation_quiz_leaderboard_v1";

function getLocalResults() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveLocalResults(results) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(results));
}

export function sortResults(results) {
  return [...results].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if ((a.durationMs || 0) !== (b.durationMs || 0)) return (a.durationMs || 0) - (b.durationMs || 0);
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });
}

export async function saveResult(result) {
  const clean = {
    name: String(result.name || "Piloto").trim().slice(0, 40),
    group: String(result.group || "").trim().slice(0, 40),
    score: Number(result.score || 0),
    total: Number(result.total || 101),
    percent: Number(result.percent || 0),
    medal: String(result.medal || "paper"),
    durationMs: Number(result.durationMs || 0),
    legalConsentAccepted: result.legalConsentAccepted === true,
    legalConsentVersion: String(result.legalConsentVersion || "").slice(0, 80),
    createdAt: new Date().toISOString()
  };

  const local = getLocalResults();
  const withId = { ...clean, id: crypto.randomUUID?.() || String(Date.now()) };
  saveLocalResults(sortResults([withId, ...local]).slice(0, 500));

  if (!db) return { mode: "local", result: withId };

  await addDoc(collection(db, "leaderboard"), {
    name: clean.name,
    group: clean.group,
    score: clean.score,
    total: clean.total,
    percent: clean.percent,
    medal: clean.medal,
    durationMs: clean.durationMs,
    legalConsentAccepted: clean.legalConsentAccepted,
    legalConsentVersion: clean.legalConsentVersion,
    createdAt: serverTimestamp()
  });

  return { mode: "firebase", result: withId };
}

export function subscribeLeaderboard(callback) {
  if (!db) {
    callback(sortResults(getLocalResults()));
    const interval = setInterval(() => callback(sortResults(getLocalResults())), 1500);
    return () => clearInterval(interval);
  }

  const q = query(collection(db, "leaderboard"), orderBy("score", "desc"), limit(500));
  return onSnapshot(q, (snapshot) => {
    const rows = snapshot.docs.map((doc) => {
      const data = doc.data();
      const created = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.createdAt;
      return { id: doc.id, ...data, createdAt: created };
    });
    callback(sortResults(rows));
  });
}
