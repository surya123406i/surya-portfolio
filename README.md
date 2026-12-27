# Hikaru — Portfolio & Freelancing Website

Personal developer portfolio and freelancing studio for **Surya Praveen Vadapalli** (**Hikaru**), built with Next.js App Router, TypeScript, Tailwind CSS v4, GSAP, Motion, and Playwright QA.

## Key Routes

- `/` — Monochrome editorial hero with stippled studio portrait, About, animated Process flowchart, Projects, ordered Skills dossier, Contact, and right-side scroll-reveal dot navigation.
- `/freelance` — Dedicated freelancing studio page with service tiers, process breakdown, and validated enquiry form.
- `/projects` — Selected main projects:
  - `JanaSankalp`
  - `Bitcoin Transaction Monitoring System` (`/projects/bitcoin-intelligence` case study)
  - `AI-Powered BTC/USDT Trading System`
  - `Maa Tarini Xerox & Stationery` (`/projects/xerox-platform` case study)
- `/skills` — 5 focused domains ordered by priority: `Cybersecurity`, `AI / ML`, `Programming`, `Web Development`, and `Android Development`.
- `/contact` — Direct contact links and Zod-validated message form (`/api/contact`).

## Running Locally

```bash
npm install
npm run dev       # http://localhost:3000
```

Or check types, lint, and production build:

```bash
npm run typecheck
npm run lint
npm run build
```

## Contact & Deployment Notes

- Direct email: `surya.vadapalli2006@gmail.com`
- Update placeholder GitHub/LinkedIn profile URLs and custom production domain (`PROFILE.contacts.siteUrl`) in `src/data/profile.ts` before final production launch.
- Wire SMTP/Resend transport in `/api/contact` when deploying live email delivery.
