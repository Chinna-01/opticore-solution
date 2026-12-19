import {
  BarChart3,
  BriefcaseBusiness,
  Code2,
  Mail,
  MessageCircle,
  Bot,
  DatabaseZap,
  Globe2,
  Handshake,
  Layers3,
  Rocket,
  ShieldCheck,
} from "lucide-react";

import type { PortfolioProject, Service } from "@/types/site";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services: Service[] = [
  {
    title: "Web Development",
    description:
      "Fast, elegant websites and web apps built for conversion, reliability, and easy scaling.",
    icon: "Code2",
    features: ["Next.js builds", "Responsive UI", "SEO foundations"],
  },
  {
    title: "Inventory Management Software",
    description:
      "Stock, warehouse, purchase, and sales workflows designed around real business operations.",
    icon: "Boxes",
    features: ["Stock tracking", "Role dashboards", "Reports"],
  },
  {
    title: "CRM/SFA Solutions",
    description:
      "Customer pipelines, field sales automation, activity tracking, and performance visibility.",
    icon: "UsersRound",
    features: ["Lead flow", "Visit planning", "Team insights"],
  },
  {
    title: "Billing Software",
    description:
      "Invoice, quotation, tax, payment, and ledger modules for streamlined daily billing.",
    icon: "ReceiptText",
    features: ["Invoices", "Payment records", "Exportable reports"],
  },
  {
    title: "Business Automation",
    description:
      "Custom workflows that remove repetitive work and connect teams, data, and decisions.",
    icon: "Workflow",
    features: ["Approvals", "Alerts", "Process mapping"],
  },
  {
    title: "Website Hosting",
    description:
      "Managed hosting, deployments, performance checks, and ongoing website care.",
    icon: "Cloud",
    features: ["Deployment", "Monitoring", "Maintenance"],
  },
  {
    title: "API Integration",
    description:
      "Secure integrations between payment gateways, CRMs, ERPs, analytics, and internal tools.",
    icon: "PlugZap",
    features: ["REST APIs", "Webhooks", "Data sync"],
  },
];

export const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  ".NET Core",
  "Angular",
  "React Native",
  "SQL Server",
  "Oracle",
  "REST APIs",
  "Vercel",
  "Azure",
  "Docker",
];

export const contact = {
  email: "contact@opticoresolution.com",
  phone: "+91 7337375742",
  whatsapp: "917337375742",
  linkedin: "https://www.linkedin.com/in/obaiah-mopuri/",
  github: "https://github.com/Chinna-01",
  site: "https://opticoresolution.vercel.app",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const socialLinks = [
  { label: "WhatsApp", href: `https://wa.me/${contact.whatsapp}`, icon: MessageCircle },
  { label: "LinkedIn", href: contact.linkedin, icon: BriefcaseBusiness },
  { label: "GitHub", href: contact.github, icon: Code2 },
  { label: "Email", href: `mailto:${contact.email}`, icon: Mail },
];

export const demoMessage =
  "Hi OptiCore, I would like a free demo of OptiCore DMS for my business.";

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "OptiCore DMS",
    description:
      "Our own distribution management platform: warehouse and stock, sales orders and invoices, van sales, field sales (SFA), collections, approvals and reports, with a web back office and an offline mobile app.",
    category: "SaaS",
    status: "In active development",
    image: "from-blue-500 via-cyan-500 to-sky-400",
    tech: [".NET API", "Angular", "React Native", "SQL Server"],
    live: "/contact",
  },
  {
    title: "Inventory and warehouse control",
    description:
      "Concept: purchase, goods receipt, stock balance, batch and expiry tracking, transfers and stock counts for trading businesses.",
    category: "SaaS",
    status: "Solution concept",
    image: "from-cyan-400 via-blue-500 to-violet-600",
    tech: ["Next.js", "SQL Server", "Tailwind"],
    live: "/contact",
  },
  {
    title: "Field sales automation (SFA)",
    description:
      "Concept: beat plans, visit tracking, orders on the go and manager reports, based on years of building SFA and van sales systems.",
    category: "Automation",
    status: "Solution concept",
    image: "from-indigo-400 via-fuchsia-500 to-rose-500",
    tech: ["React Native", ".NET", "Maps"],
    live: "/contact",
  },
  {
    title: "Billing and GST invoicing",
    description:
      "Concept: quotations, tax-ready invoices, customer ledgers, payment records and exportable reports.",
    category: "Commerce",
    status: "Solution concept",
    image: "from-emerald-400 via-cyan-500 to-blue-600",
    tech: ["TypeScript", ".NET", "SQL Server"],
    live: "/contact",
  },
  {
    title: "Business website with lead capture",
    description:
      "Concept: fast, responsive website with SEO pages, WhatsApp enquiry and a simple lead inbox for service businesses.",
    category: "Web",
    status: "Solution concept",
    image: "from-sky-400 via-violet-500 to-purple-700",
    tech: ["Next.js", "Framer Motion", "SEO"],
    live: "/contact",
  },
];

export const dmsModules = [
  { title: "Warehouse & inventory", text: "GRN, stock balance, batch and expiry, transfers, stock counts." },
  { title: "Sales & delivery", text: "Quotations, sales orders, invoices, returns and credit control." },
  { title: "Van sales", text: "Van loading, route journeys, end-of-day audit and cash settlement." },
  { title: "Field sales (SFA)", text: "Beat plans, GPS visits, targets and team productivity." },
  { title: "Finance & collections", text: "Receipts, customer ledger, cheques and receivable ageing." },
  { title: "Reports & approvals", text: "Sales, stock and collection reports with an approval inbox." },
];

export const dmsHighlights = [
  "GST (GSTIN, HSN/SAC) and VAT ready",
  "English and Arabic with full RTL",
  "Role-based access and full audit trail",
  "Offline mobile app for drivers and sales reps",
];

export const pilotOffer = {
  title: "Founding client pilot program",
  description:
    "We are onboarding our first distribution, trading and manufacturing businesses. Get OptiCore DMS free during the pilot in exchange for honest feedback.",
  perks: [
    "Free 30-minute live demo on a call or in person",
    "Free pilot setup with your own products, customers and routes",
    "Direct WhatsApp line to the founder during the pilot",
    "Founding-client pricing locked in if you continue",
  ],
  steps: [
    { title: "Book a demo", text: "Tell us how you sell and deliver today." },
    { title: "Free pilot", text: "Use OptiCore DMS with one branch or team." },
    { title: "Share feedback", text: "Short weekly check-ins on what works and what does not." },
    { title: "Go live", text: "Roll out with founding-client pricing." },
  ],
};

export const stats = [
  { value: "4+ yrs", label: "Building SFA, van sales and ERP integrations" },
  { value: "GST & VAT", label: "Tax-ready for India and the Gulf" },
  { value: "Web + Mobile", label: "Back office and offline field app" },
  { value: "Free", label: "Demo and pilot for founding clients" },
];

export const processSteps = [
  "Discovery",
  "Solution Architecture",
  "Design Prototype",
  "Agile Development",
  "Launch and Optimize",
];

export const aboutTimeline = [
  { year: "2022", title: "Started building SFA and van sales systems" },
  { year: "2023", title: "Integrated with ERPs like Dynamics 365 and SAP" },
  { year: "2024", title: "Built stock, order and data integration tools" },
  { year: "2025", title: "Moved into enterprise IT operations" },
  { year: "2026", title: "Founded OptiCore and started OptiCore DMS" },
];

export const trustSignals = [
  { title: "Business-first delivery", icon: Handshake },
  { title: "Secure architecture", icon: ShieldCheck },
  { title: "Scalable foundations", icon: Layers3 },
  { title: "Measurable outcomes", icon: BarChart3 },
  { title: "Automation expertise", icon: Bot },
  { title: "Launch momentum", icon: Rocket },
  { title: "Web presence", icon: Globe2 },
  { title: "Data-ready systems", icon: DatabaseZap },
];
