# Quiz de Aviación Básica · 101 preguntas

Este proyecto es una web interactiva para evaluar fundamentos de aviación básica.

Incluye:

- 101 preguntas reescritas con términos técnicos en inglés y español.
- Respuesta inmediata en cada pregunta.
- Resultado final con porcentaje.
- Ranking de participantes.
- Medallas:
  - Avión de papel: menos de 80%.
  - Bronce: 80% a 89.99% · Cessna 152.
  - Plata: 90% a 99.99% · Cirrus Vision Jet.
  - Oro: 100% · Boeing 747-8.
- Modo local si Firebase no está configurado.
- Ranking global cuando se configura Firebase Firestore.

---

## La idea más simple

Si no sabes programación, hazlo así:

1. Sube esta carpeta a GitHub.
2. Conecta GitHub con Vercel.
3. Publica la web.
4. Luego configura Firebase para activar ranking global.

La web funciona desde el principio, pero antes de Firebase el ranking queda guardado solo en el navegador donde se juega.

---

## Paso 1 — Crear cuenta en GitHub

1. Entra a GitHub.
2. Crea una cuenta o inicia sesión.
3. Crea un repositorio nuevo.
4. Nombre sugerido: `aviation-quiz`.
5. Déjalo como privado o público, como prefieras.
6. Sube todos los archivos de esta carpeta.

Archivos importantes:

- `package.json`
- `index.html`
- `vite.config.js`
- carpeta `src/`
- `.env.example`
- `firebase.rules`

---

## Paso 2 — Crear cuenta en Vercel

1. Entra a Vercel.
2. Crea cuenta o inicia sesión.
3. Elige **Add New Project**.
4. Conecta tu cuenta de GitHub.
5. Selecciona el repositorio `aviation-quiz`.
6. Vercel detectará que es un proyecto Vite.
7. Deja estos valores:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
8. Haz clic en **Deploy**.

Con eso ya tendrás una URL pública para compartir.

---

## Paso 3 — Crear proyecto en Firebase

1. Entra a Firebase Console.
2. Crea un proyecto nuevo.
3. Nombre sugerido: `aviation-quiz`.
4. En el proyecto, agrega una aplicación web. El ícono suele ser `</>`.
5. Firebase te mostrará una configuración parecida a esta:

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

Guarda esos datos porque los vas a pegar en Vercel.

---

## Paso 4 — Activar Firestore

1. En Firebase, abre **Firestore Database**.
2. Crea la base de datos.
3. Puedes iniciar en modo producción.
4. Luego entra a **Rules**.
5. Copia el contenido del archivo `firebase.rules`.
6. Pégalo en las reglas de Firestore.
7. Publica las reglas.

Estas reglas permiten:

- Leer el ranking.
- Crear nuevos resultados.
- No permiten editar ni borrar resultados desde la web.

---

## Paso 5 — Pegar variables Firebase en Vercel

En Vercel:

1. Abre tu proyecto.
2. Ve a **Settings**.
3. Entra a **Environment Variables**.
4. Agrega estas variables, una por una:

```txt
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

Cada valor sale del bloque `firebaseConfig` que te entregó Firebase.

Ejemplo:

```txt
VITE_FIREBASE_API_KEY = el valor de apiKey
VITE_FIREBASE_AUTH_DOMAIN = el valor de authDomain
VITE_FIREBASE_PROJECT_ID = el valor de projectId
```

Después de guardar las variables:

1. Ve a **Deployments**.
2. Haz clic en los tres puntos del último despliegue.
3. Elige **Redeploy**.

Cuando vuelva a publicar, el ranking ya debería funcionar globalmente.

---

## Paso 6 — Probar con varios celulares

1. Abre la URL de Vercel en tu celular.
2. Entra con un nombre.
3. Responde algunas preguntas.
4. Abre la misma URL en otro celular.
5. Repite con otro nombre.
6. Al finalizar, ambos resultados deben aparecer en la tabla de posiciones.

---

## Cómo editar preguntas

Las preguntas están en:

```txt
src/questions.js
```

Cada pregunta tiene esta estructura:

```js
{
  id: 1,
  topic: "Fuerzas de vuelo",
  question: "Pregunta...",
  terms: ["Lift / sustentación"],
  options: ["A", "B", "C", "D"],
  answer: 0,
  explanation: "Explicación..."
}
```

`answer: 0` significa que la opción correcta es la primera.

- Primera opción: `0`
- Segunda opción: `1`
- Tercera opción: `2`
- Cuarta opción: `3`

---

## Importante

Esta versión no exige que el usuario cree cuenta. Cualquier persona con el enlace puede participar y guardar resultado. Para un curso cerrado, se puede mejorar después con códigos de acceso, grupos, fechas de cierre o autenticación.
