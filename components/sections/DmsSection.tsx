import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { demoMessage, dmsHighlights, dmsModules, whatsappLink } from "@/data/site";

export function DmsSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8" id="opticore-dms">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 via-cyan-500/5 to-transparent p-8 dark:border-cyan-400/20 sm:p-12">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">
              Our product · Pilot open
            </span>
            <SectionHeading
              align="left"
              className="mt-5"
              title="OptiCore DMS: run distribution from warehouse to collection"
              description="One system for distributors, stockists and FMCG or pharma traders: stock, orders, van sales, field reps and collections, built by people who have shipped SFA and ERP-integrated software for years."
            />
            <ul className="mt-8 grid gap-3">
              {dmsHighlights.map((item) => (
                <li className="flex items-start gap-3 text-slate-700 dark:text-slate-200" key={item}>
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-cyan-500" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={whatsappLink(demoMessage)} rel="noopener noreferrer" target="_blank">
                  <MessageCircle />
                  Get a free demo
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/#pilot">
                  How the free pilot works
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {dmsModules.map((module) => (
              <div
                className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-950/60"
                key={module.title}
              >
                <h3 className="font-semibold text-slate-950 dark:text-white">{module.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{module.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
