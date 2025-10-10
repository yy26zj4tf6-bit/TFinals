
# Trailer Finalization — Next.js Frontend (App Router + Tailwind)

This is a **properly structured** frontend repo (no single-file dump). It matches what most contractors expect:

```
tfinals-next/
├── app/                 # App Router (Next.js 14)
│   ├── page.tsx         # Entry: Welcome → Login → Home
│   └── layout.tsx
├── components/          # Reusable UI and feature modules
│   ├── Badge.tsx
│   ├── Home.tsx
│   ├── Login.tsx
│   └── Welcome.tsx
├── contexts/            # React contexts (Auth)
│   └── AuthContext.tsx
├── lib/                 # Data seeds / helpers
│   └── data.ts
├── app/globals.css      # Tailwind styles
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── next.config.mjs
└── package.json
```

## Demo credentials
- Email: `admin@tf.local`
- Password: `demo123`
(Editable under `contexts/AuthContext.tsx` — in production you would replace with real auth.)

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy (Vercel)
1. Push this folder to a GitHub repo.
2. Import the repo in Vercel → Framework: **Next.js** (App Router).
3. Build command: `next build` (default). Output: `.next` (default).
4. No environment variables required for the demo.

> Later, when you connect to SharePoint/Power Automate, add your env vars here and wire calls from the components.

## Notes
- This is a **frontend-only** static demo. No backend/APIs yet.
- The UI and styles are Tailwind-based and match the sandbox look & feel.
- Your contractor can extend the structure with `components/batches/*`, `components/admin/*`, and API routes if needed.
