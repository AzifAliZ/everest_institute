import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Linkedin, Star, Trophy } from "lucide-react";
import { ACHIEVEMENTS, EVENTS, FACULTY, TESTIMONIALS } from "@/data/institute";
import { Reveal, Section, SectionHeading } from "./primitives";

function initials(name: string) {
  return name
    .replace(/^(Dr\.|Prof\.)\s*/i, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = TESTIMONIALS[index]!;
  const go = (dir: number) =>
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <Section id="testimonials">
      <SectionHeading eyebrow="Testimonials" title="What our students say" />
      <div className="mx-auto mt-14 max-w-3xl">
        <div className="relative rounded-3xl border bg-card p-8 shadow-soft sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
            >
              <div className="flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`size-4 ${i < item.rating ? "fill-gold text-gold" : "text-muted-foreground/40"}`}
                  />
                ))}
              </div>
              <blockquote className="mt-5 text-lg leading-relaxed sm:text-xl">
                "{item.review}"
              </blockquote>
              <div className="mt-7 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full gradient-primary font-display text-sm font-bold text-primary-foreground">
                  {initials(item.name)}
                </span>
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.course}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                aria-label={`Show testimonial from ${t.name}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-2 bg-border"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid size-10 place-items-center rounded-full border bg-card transition-colors hover:bg-secondary"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid size-10 place-items-center rounded-full border bg-card transition-colors hover:bg-secondary"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Events() {
  return (
    <Section id="events" className="gradient-soft">
      <SectionHeading
        eyebrow="Upcoming Events"
        title="What's happening on campus"
        subtitle="Open to prospective students — register at the front desk or online."
      />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {EVENTS.map((event, i) => (
          <Reveal key={event.title} delay={(i % 3) * 0.07}>
            <article className="card-hover flex h-full gap-5 rounded-2xl border bg-card p-6 shadow-soft">
              <div className="grid size-16 shrink-0 place-content-center rounded-xl gradient-primary text-center text-primary-foreground">
                <span className="font-display text-xl font-bold leading-none">{event.day}</span>
                <span className="mt-1 text-[10px] font-semibold tracking-[0.16em]">{event.month}</span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {event.type}
                </span>
                <h3 className="mt-1 font-semibold">{event.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{event.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Faculty() {
  return (
    <Section id="faculty">
      <SectionHeading
        eyebrow="Faculty"
        title="Mentors who have done the work"
        subtitle="Doctorates, researchers and practitioners who still ship, publish and consult."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FACULTY.map((person, i) => (
          <Reveal key={person.name} delay={(i % 3) * 0.07}>
            <article className="card-hover flex h-full items-center gap-5 rounded-2xl border bg-card p-6 shadow-soft">
              <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary/10 font-display text-lg font-bold text-primary">
                {initials(person.name)}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold">{person.name}</h3>
                <p className="text-sm text-muted-foreground">{person.qualification}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {person.department}
                </p>
              </div>
              <a
                href="#faculty"
                aria-label={`LinkedIn profile of ${person.name}`}
                className="grid size-9 shrink-0 place-items-center rounded-full border text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Linkedin className="size-4" />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" className="gradient-soft">
      <SectionHeading
        eyebrow="Achievements"
        title="Recognition earned, year after year"
      />
      <ol className="relative mx-auto mt-14 max-w-3xl border-l pl-8">
        {ACHIEVEMENTS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <li className="relative pb-10 last:pb-0">
              <span className="absolute -left-[41px] grid size-6 place-items-center rounded-full gradient-primary text-primary-foreground shadow-glow">
                <Trophy className="size-3" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                {item.year}
              </span>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
