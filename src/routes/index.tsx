import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar, ScrollProgress } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Courses, WhyChooseUs } from "@/components/site/Courses";
import { Facilities, Gallery } from "@/components/site/Campus";
import { AdmissionProcess, Placements, Stats } from "@/components/site/Admissions";
import { Achievements, Events, Faculty, Testimonials } from "@/components/site/Community";
import { Contact, FAQ, FloatingActions, Footer } from "@/components/site/Support";

const TITLE = "Everest Institute of Technology — Empowering Future Innovators";
const DESCRIPTION =
  "NAAC A++ accredited institute offering B.Tech, MBA and B.Sc programmes in AI, Data Science, Cyber Security and more, with 95% placements and 60+ recruiters.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollegeOrUniversity",
          name: "Everest Institute of Technology",
          description: DESCRIPTION,
          telephone: "+91 98200 45120",
          email: "admissions@everestinstitute.edu",
          address: {
            "@type": "PostalAddress",
            streetAddress: "12 Innovation Avenue",
            addressLocality: "Pune",
            postalCode: "411045",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Courses />
        <WhyChooseUs />
        <Facilities />
        <AdmissionProcess />
        <Stats />
        <Placements />
        <Testimonials />
        <Gallery />
        <Events />
        <Faculty />
        <Achievements />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <Toaster />
    </>
  );
}
