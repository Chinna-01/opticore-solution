import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";

import { ContactForm } from "@/components/forms/ContactForm";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { contact, socialLinks } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact OptiCore Solutions for web development, automation, inventory, CRM/SFA, billing software, hosting, and API integration projects.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Contact"
            title="Book a free demo or tell us what you need"
            description="Message us on WhatsApp or email. We will set up a short call, show you OptiCore DMS, and help turn your idea into a clear software plan."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <ContactForm />
            <div className="grid gap-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <Mail className="size-6 text-cyan-500" />
                <h2 className="mt-4 text-xl font-semibold">Business email</h2>
                <a className="mt-2 block text-slate-600 hover:text-cyan-500 dark:text-slate-300" href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <Phone className="size-6 text-violet-500" />
                <h2 className="mt-4 text-xl font-semibold">Phone and WhatsApp</h2>
                <a className="mt-2 block text-slate-600 hover:text-cyan-500 dark:text-slate-300" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h2 className="text-xl font-semibold">Social media</h2>
                <div className="mt-4 flex gap-3">
                  {socialLinks.map(({ label, href, icon: Icon }) => (
                    <a
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-lg border border-slate-200 bg-slate-50 transition hover:text-cyan-500 dark:border-white/10 dark:bg-white/5"
                      href={href}
                      key={label}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Icon className="size-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
