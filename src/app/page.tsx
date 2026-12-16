import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { HeroQuestion } from "@/components/landing/hero-question";
import { LandingActions } from "@/components/landing/landing-actions";

const after = [
  { when: "Today", what: "Answer five questions and read why each answer is right." },
  { when: "Tomorrow", what: "The ones you missed come back as quick flashcards." },
  { when: "Before the exam", what: "Sit timed mock papers in the new ERPM format." },
];

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 pt-safe sm:px-6">
        <BrandMark href="/" showTagline={false} />
        <LandingActions compact />
      </header>

      <main className="flex-1">
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-8 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16 lg:pt-20">
          <div className="max-w-xl lg:pt-6">
            <h1 className="text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl">
              Five ERPM questions.
              <br />
              No sign-up.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-muted">
              Practise with clear explanations and the guideline behind every answer. Free, for medical students in Sri Lanka.
            </p>
            <div className="mt-8">
              <LandingActions />
            </div>
          </div>

          <HeroQuestion />
        </section>

        <section className="border-t border-border" aria-labelledby="after">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h2 id="after" className="text-xl font-bold text-foreground">What happens next</h2>
            <ol className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-3">
              {after.map(({ when, what }) => (
                <li key={when} className="border-l-2 border-accent pl-4">
                  <p className="font-bold text-foreground">{when}</p>
                  <p className="mt-1 leading-7 text-muted">{what}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-2xl leading-7 text-muted">
              Later you&apos;ll also find a topic library, a helper for ward rounds and OSCE practice. They show up once you&apos;ve settled in.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>For learning only. Always follow your team and local guidelines.</p>
          <nav className="flex gap-5" aria-label="Footer">
            <Link href="/privacy-policy" className="hover:text-foreground">Privacy</Link>
            <Link href="/about-developer" className="hover:text-foreground">Help and feedback</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
