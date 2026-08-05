import { useState } from "react";
import { X } from "lucide-react";
import library from "@/assets/library.jpg";
import computerLab from "@/assets/computer-lab.jpg";
import hostel from "@/assets/hostel.jpg";
import sports from "@/assets/sports.jpg";
import auditorium from "@/assets/auditorium.jpg";
import researchLab from "@/assets/research-lab.jpg";
import convocation from "@/assets/convocation.jpg";
import heroCampus from "@/assets/hero-campus.jpg";
import { FACILITIES } from "@/data/institute";
import { Reveal, Section, SectionHeading } from "./primitives";

const FACILITY_IMAGES = [
  library,
  computerLab,
  hostel,
  auditorium,
  sports,
  auditorium,
  heroCampus,
  researchLab,
];

export function Facilities() {
  return (
    <Section id="facilities">
      <SectionHeading
        eyebrow="Campus Facilities"
        title="A campus designed around student life"
        subtitle="Everything from GPU labs to a 1,500-seat auditorium, within a ten-minute walk."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FACILITIES.map((facility, i) => (
          <Reveal key={facility.title} delay={(i % 4) * 0.06}>
            <article className="card-hover group h-full overflow-hidden rounded-2xl border bg-card shadow-soft">
              <div className="h-40 overflow-hidden">
                <img
                  src={FACILITY_IMAGES[i]}
                  alt={facility.title}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold">{facility.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{facility.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const GALLERY = [
  { src: heroCampus, alt: "Main campus building", span: "sm:row-span-2" },
  { src: researchLab, alt: "Robotics research lab", span: "" },
  { src: convocation, alt: "Convocation ceremony", span: "sm:row-span-2" },
  { src: library, alt: "Central library", span: "" },
  { src: auditorium, alt: "Seminar in the auditorium", span: "sm:row-span-2" },
  { src: sports, alt: "Sports complex", span: "" },
  { src: computerLab, alt: "Computer lab workshop", span: "" },
  { src: hostel, alt: "Student hostel", span: "" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <Section id="gallery" className="gradient-soft">
      <SectionHeading
        eyebrow="Gallery"
        title="Life on campus, unfiltered"
        subtitle="Labs, events, convocation and everything between. Tap any photo to enlarge."
      />
      <div className="mt-14 grid auto-rows-[170px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {GALLERY.map((item, i) => (
          <button
            key={item.alt}
            type="button"
            onClick={() => setActive(i)}
            className={`group relative overflow-hidden rounded-2xl shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${item.span}`}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-foreground/70 via-transparent to-transparent p-4 text-left text-sm font-medium text-background opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {item.alt}
            </span>
          </button>
        ))}
      </div>

      {active !== null && GALLERY[active] ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY[active]!.alt}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-sm animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close image"
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-full glass-dark text-background"
          >
            <X className="size-5" />
          </button>
          <img
            src={GALLERY[active]!.src}
            alt={GALLERY[active]!.alt}
            className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain shadow-elevated"
          />
        </div>

      ) : null}
    </Section>
  );
}
