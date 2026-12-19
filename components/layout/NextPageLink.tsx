"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

const pageFlow = [
  { href: "/", label: "Home", teaser: "OptiCore DMS and the free pilot" },
  { href: "/services", label: "Services", teaser: "What we build for your business" },
  { href: "/portfolio", label: "Portfolio", teaser: "Our product and solution concepts" },
  { href: "/about", label: "About", teaser: "Who we are and how we work" },
  { href: "/contact", label: "Contact", teaser: "Book your free demo" },
];

export function NextPageLink() {
  const pathname = usePathname();
  const index = pageFlow.findIndex((page) => page.href === pathname);
  if (index === -1) return null;

  const isLast = index === pageFlow.length - 1;
  const next = pageFlow[isLast ? 0 : index + 1];

  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-8">
      <Link
        className="group mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-white/[0.04] sm:p-8"
        href={next.href}
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">
            {isLast ? "Back to start" : "Next"}
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white sm:text-3xl">
            {next.label}
          </p>
          <p className="mt-1 text-slate-600 dark:text-slate-300">{next.teaser}</p>
        </div>
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-lg shadow-cyan-500/20 transition group-hover:translate-x-1">
          <ArrowRight className="size-6" />
        </span>
      </Link>
    </section>
  );
}
