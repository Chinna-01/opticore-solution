import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { NextPageLink } from "@/components/layout/NextPageLink";
import { MessageCircle } from "lucide-react";

import { demoMessage, whatsappLink } from "@/data/site";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <Navbar />
      <main>{children}</main>
      <NextPageLink />
      <Footer />
      <a
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/30 transition hover:-translate-y-1"
        href={whatsappLink(demoMessage)}
        rel="noopener noreferrer"
        target="_blank"
      >
        <MessageCircle className="size-6" />
      </a>
    </div>
  );
}
