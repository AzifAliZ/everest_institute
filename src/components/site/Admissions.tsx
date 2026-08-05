import { ADMISSION_STEPS, COUNTERS, PARTNERS } from "@/data/institute";
import { Button } from "@/components/ui/button";
import { Reveal, Section, SectionHeading } from "./primitives";
import { Counter } from "./Counter";

export function AdmissionProcess() {
  return (
    <Section id="admissions">
      <SectionHeading
        eyebrow="Admissions"
        title="Five steps from application to enrolment"
        subtitle="Applications for the 2026 intake close on 30 June. Rolling reviews every fortnight."
      />
      <ol className="relative mt-14 grid gap-6 lg:grid-cols-5">
        <span
          className="absolute left-6 top-6 hidden h-px w-[calc(100%-3rem)] gradient-primary lg:block"
          aria-hidden="true"
        />
        {ADMISSION_STEPS.map((step, i) => (
          <Reveal key={step.step} delay={i * 0.08}>
            <li className="relative h-full rounded-2xl border bg-card p-6 shadow-soft lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
              <span className="relative z-10 grid size-12 place-items-center rounded-full gradient-primary font-display text-sm font-bold text-primary-foreground shadow-glow">
                {step.step}
              </span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
      <Reveal delay={0.2} className="mt-12 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" variant="hero">
          <a href="#contact">Start your application</a>
        </Button>
        <Button asChild size="lg" variant="outline" className="rounded-full">
          <a href="#contact">Book a campus visit</a>
        </Button>
      </Reveal>
    </Section>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden gradient-primary px-4 py-20 sm:px-6">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
        {COUNTERS.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.05} className="text-center">
            <p className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
              <Counter value={item.value} suffix={item.suffix} />
            </p>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/75">
              {item.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Placements() {
  const logos = [...PARTNERS, ...PARTNERS];
  return (
    <Section id="placements" className="gradient-soft">
      <SectionHeading
        eyebrow="Placements"
        title="Where our graduates go"
        subtitle="60+ recruiters on campus last season, with an average package of ₹7.4 LPA."
      />
      <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max gap-4">
          {logos.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="grid h-20 w-44 shrink-0 place-items-center rounded-2xl border bg-card font-display text-lg font-semibold text-muted-foreground shadow-soft transition-colors hover:text-primary"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {[
          { stat: "₹42 LPA", label: "Highest package 2025", text: "Offered to a Cyber Security graduate by a global product firm." },
          { stat: "780+", label: "Internships secured", text: "Paid internships across product, research and analytics roles." },
          { stat: "9", label: "International partners", text: "Semester exchange and dual-credit pathways abroad." },
        ].map((card, i) => (
          <Reveal key={card.label} delay={i * 0.08}>
            <div className="card-hover h-full rounded-2xl border bg-card p-6 shadow-soft">
              <p className="font-display text-3xl font-bold text-gradient">{card.stat}</p>
              <p className="mt-2 text-sm font-semibold">{card.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
