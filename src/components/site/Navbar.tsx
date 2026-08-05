import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { GraduationCap, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/data/institute";
import { Button } from "@/components/ui/button";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left gradient-primary"
      aria-hidden="true"
    />
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-soft" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-glow">
            <GraduationCap className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-bold">Everest Institute</span>
            <span
              className={`block text-[11px] font-medium uppercase tracking-[0.2em] ${
                scrolled ? "text-muted-foreground" : "text-primary-foreground/70"
              }`}
            >
              of Technology
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                scrolled ? "text-foreground/80" : "text-primary-foreground/85"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark((v) => !v)}
            aria-label="Toggle dark mode"
            className={`grid size-10 place-items-center rounded-full border transition-colors ${
              scrolled
                ? "border-border bg-card text-foreground hover:bg-secondary"
                : "border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10"
            }`}
          >
            {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
          </button>
          <Button asChild variant="hero" className="hidden sm:inline-flex">
            <a href="#contact">Apply Now</a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className={`grid size-10 place-items-center rounded-full border lg:hidden ${
              scrolled ? "border-border text-foreground" : "border-primary-foreground/25 text-primary-foreground"
            }`}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="glass border-t px-4 pb-5 pt-2 lg:hidden">
          <div className="grid gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/85 hover:bg-secondary"
              >
                {link.label}
              </a>
            ))}
            <Button asChild variant="hero" className="mt-2 w-full">
              <a href="#contact" onClick={() => setOpen(false)}>Apply Now</a>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
