import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Soundstage } from "@/components/sections/Soundstage";
import { Skills } from "@/components/sections/Skills";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = siteUrl ? { alternates: { canonical: "/" } } : {};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role.en,
  affiliation: { "@type": "CollegeOrUniversity", name: profile.education },
  sameAs: [profile.github, profile.facebook, profile.linkedin].filter(Boolean),
  ...(siteUrl && { url: siteUrl }),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Soundstage />
      <Journey />
      <Contact />
    </>
  );
}
