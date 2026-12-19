import type { Metadata } from "next";

import { PageShell } from "@/components/layout/PageShell";
import { CTASection } from "@/components/sections/CTASection";
import { PortfolioFilterGrid } from "@/components/sections/PortfolioFilterGrid";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse OptiCore Solutions portfolio concepts for web, SaaS, automation, CRM, billing, and inventory software projects.",
};

export default function PortfolioPage() {
  return (
    <PageShell>
      <section className="px-4 pb-12 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Portfolio"
            title="Our product and the systems we build"
            description="OptiCore DMS is our own product, in active development and open for free pilots. The other cards are solution concepts we can build or tailor for your business."
          />
          <div className="mt-12">
            <PortfolioFilterGrid />
          </div>
        </div>
      </section>
      <CTASection />
    </PageShell>
  );
}
