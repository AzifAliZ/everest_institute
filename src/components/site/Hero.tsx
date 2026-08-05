import { motion } from "motion/react";
import { ArrowRight, Download, Play } from "lucide-react";
import heroCampus from "@/assets/hero-campus.jpg";
import { HERO_STATS } from "@/data/institute";
import { Button } from "@/components/ui/button";
import { Counter } from "./Counter";

export function Hero() {
  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden">
      <img
        src={heroCampus}
        alt="Everest Institute campus plaza at golden hour with students walking"
        width={1920}
        height={1088}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 gradient-hero" />

      <div className="mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-center px-4 pb-16 pt-32 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground">
            NAAC A++ Accredited · Est. 2004
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] text-primary-foreground sm:text-6xl lg:text-7xl">
            Empowering Future <span className="text-gold">Innovators</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            A research-driven campus where engineering, business and the arts meet real industry
            practice — with mentorship, modern labs and placement support from day one.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" variant="hero">
              <a href="#contact">
                Apply Now <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="glass">
              <a href="#courses">Explore Courses</a>
            </Button>
            <Button asChild size="lg" variant="glass" className="hidden sm:inline-flex">
              <a href="#about">
                <Play className="size-4" /> Campus Tour
              </a>
            </Button>
          </div>

          <a
            href="#admissions"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
          >
            <Download className="size-4" /> Download prospectus 2026
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="glass-dark mt-14 grid grid-cols-2 gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-4"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-primary-foreground/70">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
