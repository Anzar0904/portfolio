# Mohammad Anzar Akhtar — Portfolio

Personal portfolio for **Mohammad Anzar Akhtar**, an AI/ML Engineer & Full-Stack Developer shipping projects end-to-end — from deep learning model training to responsive, security-hardened deployed applications.

## About

This portfolio showcases my work across:
- **VeriPay:** Invoice review platform using FastAPI, Next.js, SQLite, and PyMuPDF, with purchase-order reconciliation, review controls, and auditable decisions.
- **Pulso:** IoMT security and patient safety research prototype using synthetic device telemetry, anomaly detection, digital twin estimates, and a DQN defense agent with clinical safety overrides.
- **CampusConnect:** 29-route Next.js 15 + Supabase student collaboration platform with college-scoped RLS policies, atomic RPCs, and GSAP/R3F motion UI.
- **CI-MRGS:** Deep learning framework for multi-modal brain tumor segmentation on BraTS 2024 using Attention U-Net and Focal Tversky + Boundary loss.
- **AIOS:** Personal AI Operating System in Python with unidirectional layered architecture, state machine dispatch, and typed local event bus.
- **EcoPackAI:** AI packaging sustainability scoring engine shipped during my Infosys Full Stack Internship.

## Tech Stack

- **Framework:** Next.js 15 (App Router, React 19)
- **Styling:** Tailwind CSS, Geist Sans & Geist Mono fonts
- **Icons & Motion:** Lucide Icons, React Icons, Framer Motion
- **Theme:** Dark / Light mode via `next-themes`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Production Build

```bash
npm run build
```

## Connect

- **GitHub:** [github.com/Anzar0904](https://github.com/Anzar0904)
- **LinkedIn:** [linkedin.com/in/anzar-akhtar-b25397343](https://www.linkedin.com/in/anzar-akhtar-b25397343)
- **Email:** [anzar0904@gmail.com](mailto:anzar0904@gmail.com)

## Validation and site URL

Run `npm run lint`, `npm run typecheck`, and `npm run build` before publishing.
The build also runs lint and TypeScript checks. Geist fonts are bundled locally,
so the build does not need Google Fonts access.

Canonical metadata, structured data, robots, and the sitemap share the origin in
`lib/site.ts`. Set `NEXT_PUBLIC_SITE_URL` to the production origin when changing
domains. The fallback is the published portfolio URL listed on the GitHub
repository: `https://portfolio-campus8.vercel.app`.

The avatar, icons, and social preview use separate optimized assets. Essential
content renders visibly without JavaScript; reduced-motion preferences disable
the typing, shimmer, and entrance movement.
