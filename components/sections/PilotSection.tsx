import { CheckCircle2, Mail, MessageCircle } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { contact, demoMessage, pilotOffer, whatsappLink } from "@/data/site";

export function PilotSection() {
  return (
    <section className="scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8" id="pilot">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Free pilot"
          title={pilotOffer.title}
          description={pilotOffer.description}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-lg font-semibold">What you get</h3>
            <ul className="mt-5 grid gap-4">
              {pilotOffer.perks.map((perk) => (
                <li className="flex items-start gap-3 text-slate-700 dark:text-slate-200" key={perk}>
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                  {perk}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={whatsappLink(demoMessage)} rel="noopener noreferrer" target="_blank">
                  <MessageCircle />
                  Join the pilot on WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`mailto:${contact.email}?subject=${encodeURIComponent("OptiCore DMS free demo")}`}>
                  <Mail />
                  Email us
                </a>
              </Button>
            </div>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {pilotOffer.steps.map((step, index) => (
              <li
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-slate-950/60"
                key={step.title}
              >
                <span className="text-sm font-semibold text-cyan-500">Step {index + 1}</span>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
