"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { contact, whatsappLink } from "@/data/site";

function buildMessage(form: HTMLFormElement) {
  const data = new FormData(form);
  const value = (key: string) => String(data.get(key) ?? "").trim();
  return [
    `Hi OptiCore, I am ${value("name")}${value("company") ? ` from ${value("company")}` : ""}.`,
    `Interested in: ${value("service")}`,
    value("message"),
    value("email") ? `Email: ${value("email")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappLink(buildMessage(event.currentTarget)), "_blank", "noopener,noreferrer");
  }

  function handleEmail(event: React.MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    const subject = encodeURIComponent("OptiCore enquiry");
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(buildMessage(form))}`;
  }

  return (
    <motion.form
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-950/5 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/20"
      initial={{ opacity: 0, y: 24 }}
      onSubmit={handleSubmit}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input className="form-field" name="name" placeholder="Your name" required />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email
          <input className="form-field" name="email" placeholder="you@company.com" type="email" />
        </label>
      </div>
      <label className="mt-4 grid gap-2 text-sm font-medium">
        Company
        <input className="form-field" name="company" placeholder="Company name" />
      </label>
      <label className="mt-4 grid gap-2 text-sm font-medium">
        I am interested in
        <select className="form-field" defaultValue="Free demo of OptiCore DMS" name="service">
          <option>Free demo of OptiCore DMS</option>
          <option>Joining the free pilot</option>
          <option>Inventory Software</option>
          <option>CRM/SFA Solution</option>
          <option>Billing Software</option>
          <option>Business Automation</option>
          <option>Web Development</option>
          <option>API / ERP Integration</option>
        </select>
      </label>
      <label className="mt-4 grid gap-2 text-sm font-medium">
        Message
        <textarea
          className="form-field min-h-32 resize-none"
          name="message"
          placeholder="Tell us about your business and what you want to improve."
        />
      </label>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button size="lg" type="submit">
          <MessageCircle />
          Send on WhatsApp
        </Button>
        <Button onClick={handleEmail} size="lg" type="button" variant="outline">
          <Mail />
          Send by email
        </Button>
      </div>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        We usually reply within one working day.
      </p>
    </motion.form>
  );
}
