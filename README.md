# Hikaru — Portfolio & Freelancing Website

Personal developer portfolio and freelancing studio for **Surya Praveen Vadapalli** (**Hikaru**), built with Next.js App Router, TypeScript, Tailwind CSS v4, Motion, and Playwright QA.

## Key Routes

- `/` — Monochrome editorial hero with stippled studio portrait, About Me, Projects, Skills, Labs, Blog, Contact, and right-side scroll-reveal dot navigation.
- `/freelance` — Dedicated freelancing studio page (reached by clicking **Hikaru** in the navigation from any page) with service tiers, 6-stage project process, and validated enquiry form.
- `/projects` & `/projects/[slug]` — Full case studies (`IRIS`, `Bitcoin Monitoring & Investigation Platform`, `KIVA`, `JanaSankalp`, `Campus Pulse / NexusVoca`, `LocalConnect`, `Maa Tarini Print Platform`).
- `/skills` — 8-category technical capability breakdown (`Programming`, `Frontend`, `Backend`, `Database`, `Mobile`, `AI/ML`, `Cybersecurity`, `Tools`).
- `/labs` — Interactive `SIH26146` anomaly scoring & `IRIS` memory gate simulations plus research notes.
- `/blog` & `/blog/[slug]` — Monochrome editorial technical notes.
- `/contact` — Direct contact links and Zod-validated message form (`/api/contact`).

## Running Locally

```bash
npm install
npm run dev       # http://localhost:3000
```

Or build and run production + E2E tests:

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

## Pending Personal Information Before Production Launch

Replace the clearly marked placeholders in `src/data/profile.ts`, `src/data/projects.ts`, and `.env` before deploying:
- Verified personal email address (currently `hikaru@placeholder.dev`) & SMTP/Resend transport in `/api/contact`.
- Verified GitHub and LinkedIn profile URLs.
- Public repository / live demo URLs and screenshots for case studies (and source details for `JanaSankalp` and `Campus Pulse / NexusVoca`).
- Custom production domain for `PROFILE.contacts.siteUrl` (`sitemap.ts` / `robots.ts`).
