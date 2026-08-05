import {
  Award,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Building2,
  ChartNoAxesCombined,
  CircuitBoard,
  Cpu,
  FlaskConical,
  GraduationCap,
  Handshake,
  Landmark,
  MonitorPlay,
  Palette,
  ShieldCheck,
  Target,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { COURSES, WHY_US } from "@/data/institute";
import { Reveal, Section, SectionHeading } from "./primitives";

const ICONS: Record<string, LucideIcon> = {
  Cpu,
  BrainCircuit,
  ChartNoAxesCombined,
  ShieldCheck,
  CircuitBoard,
  Landmark,
  Briefcase,
  Palette,
  GraduationCap,
  Building2,
  MonitorPlay,
  Handshake,
  Target,
  Award,
  BookOpen,
  FlaskConical,
};

export function Courses() {
  return (
    <Section id="courses">
      <SectionHeading
        eyebrow="Programmes"
        title="Courses built with the people who hire"
        subtitle="Eight flagship programmes, each refreshed annually with an industry advisory board."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {COURSES.map((course, i) => {
          const Icon = ICONS[course.icon] ?? Cpu;
          return (
            <Reveal key={course.title} delay={(i % 4) * 0.07}>
              <article className="card-hover group flex h-full flex-col rounded-2xl border bg-card p-6 shadow-soft">
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:gradient-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{course.title}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {course.duration}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {course.description}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Learn More
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function WhyChooseUs() {
  return (
    <Section className="gradient-soft">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="Everything a serious student needs, in one campus"
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_US.map((item, i) => {
          const Icon = ICONS[item.icon] ?? Award;
          return (
            <Reveal key={item.title} delay={(i % 4) * 0.06}>
              <div className="card-hover h-full rounded-2xl border bg-card p-6 shadow-soft">
                <Icon className="size-6 text-primary" />
                <h3 className="mt-4 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
