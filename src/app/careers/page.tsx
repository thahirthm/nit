import type { Metadata } from "next";
import { CareersHero } from "@/components/careers/CareersHero";
import { CareersOpenRoles } from "@/components/careers/CareersOpenRoles";
import { CareersWhyUs } from "@/components/careers/CareersWhyUs";
import { CareersGallery } from "@/components/careers/CareersGallery";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Careers",
  description: "Build your career at NIT and work on high-impact national infrastructure and technology initiatives across energy, telecom, transportation and smart systems in Saudi Arabia.",
};

export default function CareersPage() {
  return (
    <main className="min-h-screen">
      {/* Hero — no reveal, it's the immediate above-the-fold content */}
      <CareersHero />

      <Reveal>
        <CareersOpenRoles />
      </Reveal>

      <Reveal>
        <CareersWhyUs />
      </Reveal>

      {/* The on-site application form (CareersApply) was replaced by the "Explore opportunities"
          button in CareersWhyUs, which links to the external careers platform. */}

      <Reveal>
        <CareersGallery />
      </Reveal>
    </main>
  );
}
