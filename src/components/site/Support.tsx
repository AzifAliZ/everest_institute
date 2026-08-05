import { useEffect, useState } from "react";
import {
  ArrowUp,
  Clock,
  Facebook,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { toast } from "sonner";
import { FAQS, COURSES, NAV_LINKS } from "@/data/institute";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Reveal, Section, SectionHeading } from "./primitives";

export function FAQ() {
  return (
    <Section id="faq">
      <SectionHeading eyebrow="FAQ" title="Answers before you ask" />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((faq, i) => (
            <AccordionItem key={faq.q} value={`item-${i}`} className="border-b">
              <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}

const CONTACT_DETAILS = [
  { icon: MapPin, label: "Campus", value: "Everest Institute, 12 Innovation Avenue, Pune 411045" },
  { icon: Phone, label: "Admissions", value: "+91 98200 45120" },
  { icon: Mail, label: "Email", value: "admissions@everestinstitute.edu" },
  { icon: Clock, label: "Working hours", value: "Mon–Sat · 9:00 AM to 6:00 PM" },
];

export function Contact() {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Enquiry received", {
      description: "Our admissions team will call you within one working day.",
    });
    e.currentTarget.reset();
  };

  return (
    <Section id="contact" className="gradient-soft">
      <SectionHeading
        eyebrow="Contact"
        title="Talk to our admissions team"
        subtitle="Send an enquiry, or drop in for a campus walkthrough any weekday."
      />
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border bg-card p-6 shadow-soft sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required placeholder="Ananya Sharma" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" type="tel" required placeholder="+91 90000 00000" />
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="you@example.com" />
            </div>
            <div className="mt-4 grid gap-2">
              <Label htmlFor="course">Programme of interest</Label>
              <Input id="course" name="course" list="course-list" placeholder="Artificial Intelligence" />
              <datalist id="course-list">
                {COURSES.map((c) => (
                  <option key={c.title} value={c.title} />
                ))}
              </datalist>
            </div>
            <div className="mt-4 grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={4} placeholder="Tell us what you'd like to know." />
            </div>
            <Button type="submit" size="lg" variant="hero" className="mt-6 w-full">
              Submit enquiry
            </Button>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-5">
          <div className="relative h-64 overflow-hidden rounded-3xl border shadow-soft">
            <div className="absolute inset-0 gradient-primary opacity-90" />
            <div
              className="absolute inset-0 opacity-25 [background-image:linear-gradient(oklch(1_0_0/0.6)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.6)_1px,transparent_1px)] [background-size:38px_38px]"
              aria-hidden="true"
            />
            <div className="absolute inset-0 grid place-items-center text-center text-primary-foreground">
              <div>
                <MapPin className="mx-auto size-8" />
                <p className="mt-2 font-semibold">Everest Institute of Technology</p>
                <p className="text-sm text-primary-foreground/80">Map preview · Pune, Maharashtra</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
            {CONTACT_DETAILS.map((detail) => (
              <div key={detail.label} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <detail.icon className="size-[18px]" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {detail.label}
                  </p>
                  <p className="text-sm font-medium">{detail.value}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#contact"
                  aria-label="Social media profile"
                  className="grid size-10 place-items-center rounded-full border text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-card px-4 py-14 sm:px-6">
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl gradient-primary text-primary-foreground">
              <GraduationCap className="size-5" />
            </span>
            <span className="font-display text-base font-bold">Everest Institute</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            NAAC A++ accredited institute of technology, management and the arts. Building capable
            graduates since 2004.
          </p>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">Quick Links</h3>
          <ul className="mt-4 grid gap-2.5">
            {NAV_LINKS.slice(0, 6).map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Courses">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">Courses</h3>
          <ul className="mt-4 grid gap-2.5">
            {COURSES.slice(0, 6).map((course) => (
              <li key={course.title}>
                <a href="#courses" className="text-sm text-muted-foreground hover:text-primary">
                  {course.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">Contact</h3>
          <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
            <li>12 Innovation Avenue, Pune 411045</li>
            <li>+91 98200 45120</li>
            <li>admissions@everestinstitute.edu</li>
            <li>Mon–Sat · 9:00 AM – 6:00 PM</li>
          </ul>
          <div className="mt-4 flex gap-2">
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#contact"
                aria-label="Social media profile"
                className="grid size-9 place-items-center rounded-full border text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-7xl border-t pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Everest Institute of Technology. All rights reserved.
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <a
        href="#contact"
        aria-label="Chat with an admissions counsellor"
        className="grid size-12 place-items-center rounded-full bg-gold text-gold-foreground shadow-elevated transition-transform hover:scale-105"
      >
        <MessageCircle className="size-5" />
      </a>
      <a
        href="tel:+919820045120"
        aria-label="Call admissions"
        className="grid size-12 place-items-center rounded-full gradient-primary text-primary-foreground shadow-elevated transition-transform hover:scale-105"
      >
        <Phone className="size-5" />
      </a>
      {show ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="grid size-12 place-items-center rounded-full border bg-card text-foreground shadow-elevated transition-transform hover:scale-105 animate-fade-in"
        >
          <ArrowUp className="size-5" />
        </button>
      ) : null}
    </div>
  );
}
