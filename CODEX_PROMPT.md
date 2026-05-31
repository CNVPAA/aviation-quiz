# Prompt sugerido para Codex

Toma este proyecto React/Vite llamado `aviation-quiz`. Necesito que lo revises para desplegarlo en Vercel con Firebase Firestore.

Objetivos:

1. Verificar que el proyecto compile con `npm run build`.
2. Confirmar que la app funciona aunque Firebase no esté configurado, usando ranking local.
3. Confirmar que, al configurar las variables `VITE_FIREBASE_*`, el ranking se guarda en Firestore en la colección `leaderboard`.
4. Revisar que las reglas de `firebase.rules` permitan crear resultados válidos, leer ranking y bloquear edición/borrado.
5. No cambiar la estética principal: negro, grises, blanco, amarillo, azul cielo moderado.
6. Mantener medallas:
   - Menos de 80%: avión de papel.
   - 80% a 89.99%: bronce, Cessna 152.
   - 90% a 99.99%: plata, Cirrus Vision Jet.
   - 100%: oro, Boeing 747-8.
7. Mantener las preguntas con términos técnicos en inglés y español.
8. Si encuentras errores, corrígelos y explícame los cambios en español sencillo, paso a paso.

También necesito instrucciones simples para una persona sin conocimientos de programación: GitHub, Vercel, Firebase, variables de entorno y prueba con varios celulares.
