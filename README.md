# rzstudio.dev

Sitio público de RZ Studio y su panel privado. Next.js 16, React 19.

- `src/content/sitio.ts`: todos los textos, precios y proyectos. La página y el chat leen de aquí.
- `src/content/conocimiento.ts`: instrucciones del chat, armadas con esos mismos textos.
- `src/app/(sitio)`: portada y páginas legales.
- `src/app/api/chat`: chat público. Sin `ANTHROPIC_API_KEY` avisa que no está disponible; nunca simula respuestas.
- `src/app/admin`, `src/app/activate`: panel y activación de pruebas beta.

```bash
npm ci
npm run dev      # http://localhost:3000
npm test
npx eslint src
npm run build
```

Las variables de entorno están en `.env.example`. Una fusión a `main` publica en Cloud Run (`cloudbuild.yaml`).
