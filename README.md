## FinBridge Platform Redesign

FinBridge is a multilingual marketing site that showcases the company's domestic financial technology stack.  
The experience presents all current pages from [finbridge.uz](https://finbridge.uz) with a refreshed UI, modern animations, and content parity across Uzbek, Russian, and English.

### Features

- **Three languages** — `/ru`, `/uz`, `/en` routes share the very same data set translated for each locale.
- **All existing pages** — home, about, solutions, software development, cash solutions, import substitution, clients, partners, contact, and ADM portal hand-off.
- **Motion-rich UI** — Tailwind-based gradients and Framer Motion transitions emphasise FinBridge's future-first positioning.
- **Remote media** — reuses official imagery and logos hosted on finbridge.uz.
- **Static pre-rendering** — every locale/page combination is pre-generated for fast delivery on Vercel.

### Local Development

```bash
npm install
npm run dev
# visit http://localhost:3000
```

### Quality Gates

```bash
npm run lint
npm run build
```

Both commands must succeed before deploying.

### Deployment

The project is deployed to Vercel with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-0cc2a685
```

Production URL: **https://agentic-0cc2a685.vercel.app**

### Tech Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS
- Framer Motion

### Structure

```
src/
├─ app/
│  ├─ [locale]/...  # localized routes
├─ components/      # UI building blocks & animated sections
├─ content/         # locale dictionaries (ru, uz, en)
└─ lib/             # i18n helpers & shared utilities
```
