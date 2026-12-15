import Link from "next/link";
import { Activity, ArrowRight, Images, Stethoscope } from "lucide-react";
import { AppShell } from "@/components/app-shell";

/** ERPM Part II (new format): 18 OSCE stations of 10 minutes. */
const CIRCUIT: Array<[string, number]> = [
  ["Medicine", 4],
  ["Paediatrics", 3],
  ["Surgery", 3],
  ["Obstetrics & Gynaecology", 3],
  ["Psychiatry", 1],
  ["Community Medicine", 2],
  ["Forensic Medicine", 2],
];

export default function SimulatePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <header className="border-b border-border pb-5">
          <p className="section-label">Simulate</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Practise on patients who can&apos;t be harmed.</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">Talk to an AI patient, work a case from history to plan, and read clinical images, then get examiner-style feedback.</p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { href: "/osce", Icon: Activity, title: "OSCE stations", body: "A timed history-taking station with an AI patient who answers by voice, then a mark scheme and feedback." },
            { href: "/clinical", Icon: Stethoscope, title: "Case workup", body: "Move from complaint to history, examination, differentials and review with guided steps." },
            { href: "/image-diagnosis", Icon: Images, title: "Image diagnosis", body: "Upload a de-identified clinical image for a structured, clearly labelled AI interpretation." },
          ].map(({ href, Icon, title, body }) => (
            <Link key={href} href={href} className="surface-card surface-card--interactive flex flex-col">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-brand-soft text-brand-strong"><Icon aria-hidden="true" className="h-5 w-5" /></span>
              <p className="mt-4 font-semibold text-foreground">{title}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{body}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-accent">Start <ArrowRight aria-hidden="true" className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>

        <section className="surface-card" aria-labelledby="circuit">
          <h2 id="circuit" className="text-lg font-semibold tracking-[-0.02em] text-foreground">The ERPM Part II circuit</h2>
          <p className="mt-1 text-sm text-muted">18 stations of 10 minutes. Practise the mix you&apos;ll face; a full circuit mode is next on the roadmap.</p>
          <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
            {CIRCUIT.flatMap(([name, n]) => Array.from({ length: n }, (_, i) => (
              <span key={`${name}-${i}`} title={name} className="h-8 w-8 rounded-[8px] bg-brand-soft ring-1 ring-brand/10 first:bg-accent/20" />
            )))}
          </div>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {CIRCUIT.map(([name, n]) => (
              <li key={name} className="flex items-center justify-between rounded-[10px] bg-surface-subtle px-3 py-2">
                <span className="text-foreground">{name}</span>
                <span className="font-mono text-xs text-muted">{n}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AppShell>
  );
}
