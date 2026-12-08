import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { WhyRubytes } from "@/components/sections/WhyRubytes";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { NumbersBand } from "@/components/sections/NumbersBand";
import { CTABand } from "@/components/sections/CTABand";
import { ContactSection } from "@/components/sections/ContactSection";
import type { Metadata } from "next";
import { stats } from "@/content/stats";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid index="01" />
      <FeaturedWork index="02" />
      <NumbersBand stats={stats} />
      <WhyRubytes index="03" />
      <ProcessSection index="04" />
      <Testimonials />
      <CTABand />
      <ContactSection index="05" />
    </>
  );
}
