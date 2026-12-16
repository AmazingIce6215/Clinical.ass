# Orizon

Structured clinical learning for medical students and junior clinicians — guided workups, case-based teaching, OSCE practice, image review, and common scoring tools.

## What's inside

Five tabs, built around the Sri Lanka ERPM exam (new format: Part I three papers of 50 T/F and single-best-answer questions; Part II 18-station OSCE).

- **Today**: streak, due flashcards, ERPM countdown, weakest topics and the next best step.
- **Library**: 29 high-yield ERPM articles (nutshell, red flags, "what the consultant will ask"), each citing public guidelines (SL MoH, WHO, NICE and others), plus 100+ calculators with their evidence.
- **Practice**: a stored, cited question bank (tutor or timed exam mode), mock papers per ERPM paper, and spaced-repetition flashcards made automatically from mistakes.
- **Rounds**: de-identified patient cards (no name or number fields; NIC, phone, BHT, dates and titled names are removed on the device), one-tap one-liner/SOAP/ISBAR presentations, and a pre-round check with red flags. Cards stay on the device and delete themselves after 48 hours.
- **Simulate**: OSCE stations with an AI patient, case workups and image diagnosis.
- **Search and Ask (⌘K)**: ward abbreviations work (SOB, AKI, DKA, PPH). Ask Orizon answers only from the cited library and says so when a topic is not covered.

Every article, question and answer shows its source and has a **Report an error** button. Content is author-checked against public guidelines and not yet doctor-reviewed.

### Privacy and AI

All AI requests, including images, go to Groq only (no retention of inference data by default; turn on Zero Data Retention in the Groq console under Data Controls). Gemini is no longer used. Every AI and email route is rate limited per IP and refuses requests from other websites; free-text routes are scrubbed for names, dates and numbers on the server.

## Quick start

```bash
npm install
cp .env.example .env.local
# Add your GROQ_API_KEY to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy free on Vercel

1. Push this repo to GitHub
2. Import at [vercel.com](https://vercel.com)
3. Add environment variable: `GROQ_API_KEY` = your key (Production + Preview)
4. Redeploy after adding the variable
5. Verify at `/api/health` — should return `{ "groqConfigured": true }`
6. Optional: apply `supabase/migrations/00006_learner_sync.sql` to sync progress across devices, set `RESEND_API_KEY` and `FEEDBACK_EMAIL_TO` to receive error reports by email, and set `NEXT_PUBLIC_GOOGLE_AUTH=true` after enabling Google in Supabase Auth.

## Checks

`npm run lint`, `npx tsc --noEmit`, `npm test` (calculator scoring, de-identification, question bank, spaced repetition, search and content integrity) and `npm run build` all run in GitHub Actions on every pull request.

## Disclaimer

**For educational use only.** Not a substitute for clinical judgement, senior review, or local protocols. Do not use Orizon as the basis for patient-care decisions.

## Tech stack

- Next.js 16 · React 19 · Tailwind CSS 4
- Framer Motion · next-themes · Groq SDK
