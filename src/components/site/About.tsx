import { Compass, Eye, History, Quote } from "lucide-react";
import library from "@/assets/library.jpg";
import computerLab from "@/assets/computer-lab.jpg";
import { Reveal, Section, SectionHeading } from "./primitives";

const PILLARS = [
  {
    icon: Compass,
    title: "Our Mission",
    text: "To build capable, ethical professionals through rigorous teaching, applied research and a culture of curiosity.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be South Asia's most student-centred institute — where every graduate leaves with proof of what they can build.",
  },
  {
    icon: History,
    title: "Our History",
    text: "Founded in 2004 with 3 programmes and 180 students, today a 42-acre campus with 24 programmes and 18,000 alumni.",
  },
];

export function About() {
  return (
    <Section id="about" className="gradient-soft">
      <SectionHeading
        eyebrow="About the Institute"
        title="Two decades of building careers that compound"
        subtitle="Everest Institute pairs academic depth with industry practice, so students graduate with a portfolio, a network and a plan."
      />

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-3xl shadow-elevated">
            <img
              src={library}
              alt="Students studying in the naturally lit central library"
              width={1024}
              height={768}
              loading="lazy"
              className="h-[420px] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 hidden w-52 overflow-hidden rounded-2xl border-4 border-background shadow-elevated sm:block lg:-right-8">
            <img
              src={computerLab}
              alt="Students working in the institute computer lab"
              width={1024}
              height={768}
              loading="lazy"
              className="h-36 w-full object-cover"
            />
          </div>
          <div className="glass absolute -left-2 top-6 rounded-2xl px-4 py-3 shadow-soft lg:-left-8">
            <p className="font-display text-2xl font-bold text-primary">42</p>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Acre campus
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <div className="card-hover flex gap-4 rounded-2xl border bg-card p-6 shadow-soft">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <pillar.icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.1}>
        <figure className="mt-14 grid gap-6 rounded-3xl border bg-card p-8 shadow-soft sm:p-10 lg:grid-cols-[auto_1fr] lg:items-start">
          <div className="flex items-center gap-4">
            <span className="grid size-16 place-items-center rounded-2xl gradient-primary font-display text-xl font-bold text-primary-foreground">
              RS
            </span>
            <figcaption className="lg:hidden">
              <p className="font-semibold">Dr. Rajeev Sharma</p>
              <p className="text-sm text-muted-foreground">Principal</p>
            </figcaption>
          </div>
          <div>
            <Quote className="size-6 text-primary/40" />
            <blockquote className="mt-3 text-lg leading-relaxed text-foreground/90">
              "We measure ourselves by what our students can do on the day they leave, not by what
              they memorised. Every lab, every mentor hour and every industry project here exists to
              make that outcome real."
            </blockquote>
            <figcaption className="mt-4 hidden lg:block">
              <p className="font-semibold">Dr. Rajeev Sharma</p>
              <p className="text-sm text-muted-foreground">Principal, Everest Institute of Technology</p>
            </figcaption>
          </div>
        </figure>
      </Reveal>
    </Section>
  );
}
