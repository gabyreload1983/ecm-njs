# Estudio Contable Mugica

Sitio web del estudio — Next.js + Tailwind CSS, deploy automático en Vercel.

## Editar textos y datos

Casi todo está en **`lib/site.ts`**: nombre, matrícula, email, horario, WhatsApp,
servicios y pasos. Los textos del hero y "El estudio" están en `app/page.tsx`.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # verificar antes de pushear
```

Cada push a `main` se publica en producción; cualquier otra rama genera un preview en Vercel.
