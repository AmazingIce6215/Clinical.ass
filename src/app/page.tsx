import Link from "next/link";
import { AlertTriangle, BedDouble, BookOpenText, Calculator, Drama, GraduationCap, LockKeyhole, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { LandingActions } from "@/components/landing/landing-actions";
import { ARTICLES, QUESTIONS } from "@/lib/content";
import { getAllCalculators } from "@/lib/calculators/registry";

const pillars: Array<{ Icon: LucideIcon; title: string; body: string }> = [
  { Icon: BookOpenText, title: "Library", body: "High-yield ERPM topics written in plain words, with a nutshell, red flags, what the consultant will ask, and the public guideline behind every line." },
  { Icon: GraduationCap, title: "Question bank", body: "True/False and single best answer questions in the new ERPM Part I format, timed mock papers, and flashcards made automatically from every miss." },
  { Icon: BedDouble, title: "Rounds companion", body: "De-identified patient cards, one-tap SOAP and ISBAR presentations, and a pre-round check of red flags, likely questions and the right calculators." },
  { Icon: Drama, title: "Simulate", body: "Talk to an AI patient with voice in timed OSCE stations, work up cases step by step, and review clinical images." },
  { Icon: Calculator, title: "Clinical tools", body: "Over 100 scores and formulas, each with its evidence, population and limitations in view." },
];

export default function HomePage() {
  const calculators = getAllCalculators().length;

  return (
    <div className="min-h-dvh bg-background">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 pt-safe sm:px-6 lg:px-8">
          <span className="rounded-[12px] bg-white/90 px-2 dark:bg-surface/90"><BrandMark href="/" showTagline={false} /></span>
          <span className="rounded-[12px] bg-white/90 p-1 dark:bg-surface/90"><LandingActions compact /></span>
        </div>
      </header>

      <main>
        <section className="dawn-hero !rounded-none px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-8">
          <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-center">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold text-white/85 ring-1 ring-white/20">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-amber-300" /> Free for medical students and ERPM candidates
              </p>
              <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                Learn it. Practise it. <span className="dawn-text">Use it on the ward.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                Orizon is the study and ward companion with an AI that shows its sources. Read the topic, drill the questions, present your patient, and practise the OSCE, all in one calm place.
              </p>
              <div className="mt-8">
                <LandingActions inverted />
              </div>
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
                {[
                  [ARTICLES.length, "cited articles"],
                  [QUESTIONS.length, "ERPM questions"],
                  [calculators, "calculators"],
                ].map(([n, label]) => (
                  <div key={label}>
                    <dt className="sr-only">{label}</dt>
                    <dd className="font-mono text-3xl font-semibold tabular-nums">{n}</dd>
                    <dd className="text-xs uppercase tracking-[0.1em] text-white/60">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div aria-hidden="true" className="relative hidden lg:block">
              <div className="rotate-[1.5deg] rounded-[20px] bg-surface p-5 text-foreground shadow-panel">
                <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-accent" /> Ask Orizon</div>
                <p className="mt-3 rounded-[12px] bg-surface-subtle p-3 text-sm text-muted">What is the fluid quota in the dengue critical phase?</p>
                <p className="mt-3 text-[15px] leading-7">
                  Maintenance for 24 hours plus a 5% deficit, for the whole 48-hour critical phase, using ideal weight capped at 50 kg
                  <span className="mx-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-soft px-1.5 text-[11px] font-bold text-brand-strong">1</span>
                  — about 4,600 mL for a 50 kg adult.
                </p>
                <p className="mt-3 border-t border-border pt-3 text-xs text-muted">[1] Dengue fever and DHF · Ministry of Health, Sri Lanka</p>
              </div>
              <div className="-mt-6 ml-10 -rotate-[2deg] rounded-[16px] border border-danger/25 bg-danger-soft p-4 text-sm text-foreground shadow-panel">
                <p className="flex items-center gap-2 font-semibold text-danger"><AlertTriangle className="h-4 w-4" /> Escalate first</p>
                <p className="mt-1">Pulse pressure 20 mmHg or less: compensated shock.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="pillars">
          <p className="section-label">One app, the whole clinical day</p>
          <h2 id="pillars" className="mt-2 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Before, during and after the ward round.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {pillars.map(({ Icon, title, body }) => (
              <article key={title} className="surface-card">
                <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-brand-soft text-brand-strong"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-surface" aria-labelledby="trust">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
            <div>
              <p className="section-label">Built to be trusted</p>
              <h2 id="trust" className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-foreground">Honest by design.</h2>
            </div>
            <div className="space-y-2">
              <p className="flex items-center gap-2 font-semibold text-foreground"><ShieldCheck aria-hidden="true" className="h-5 w-5 text-success" /> Every answer cites its source</p>
              <p className="text-sm leading-6 text-muted">Articles and questions name the Sri Lankan, WHO or other public guideline they come from. The AI answers only from the library and says when it doesn&apos;t know. Anything that looks wrong can be reported in one tap.</p>
            </div>
            <div className="space-y-2">
              <p className="flex items-center gap-2 font-semibold text-foreground"><LockKeyhole aria-hidden="true" className="h-5 w-5 text-brand-strong" /> Patients stay anonymous</p>
              <p className="text-sm leading-6 text-muted">Rounds cards have no name fields. Your device strips NIC numbers, phone numbers, BHT numbers, dates and names before anything is saved, and cards delete themselves after 48 hours.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Your next round starts here.</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">No card details, no paywall. Try it as a guest, or sign in to keep your progress on every device.</p>
          <div className="mt-8 flex justify-center"><LandingActions /></div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs leading-5 text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Educational support for supervised clinical learning. Not a substitute for clinical judgement, your team, or local protocols.</p>
          <nav className="flex gap-4" aria-label="Footer">
            <Link href="/privacy-policy" className="hover:text-foreground">Privacy</Link>
            <Link href="/about-developer" className="hover:text-foreground">Help and feedback</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
