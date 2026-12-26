
"use client";
import Link from "next/link";
import { FaBalanceScale, FaGavel, FaFileInvoiceDollar, FaBuilding } from "react-icons/fa";

const areas = [
  {
    Icon: FaBalanceScale,
    title: "Civil Law",
    subtitle: "Property, Contracts & Litigation",
    desc: "Representation in property disputes, contract matters, and civil court proceedings.",
  },
  {
    Icon: FaGavel,
    title: "Criminal Defense",
    subtitle: "Bail, Trial & Appeals",
    desc: "Legal advice and defense representation through criminal court proceedings.",
  },
  {
    Icon: FaFileInvoiceDollar,
    title: "Income Tax",
    subtitle: "Advice, Assessment & Appeals",
    desc: "Assistance with tax compliance, assessment matters, and tax disputes.",
  },
  {
    Icon: FaBuilding,
    title: "Company Matters",
    subtitle: "Corporate Advice & Compliance",
    desc: "Legal support for company documentation, compliance, and business matters.",
  },
];

export default function PracticeAreas() {
  return (
    <section className="bg-navy text-body">
      <div className="site-container py-16 sm:py-20">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-3xl flex-col gap-2">
            <p className="eyebrow">Areas of Practice</p>
            <h2 className="section-title">
              Focused Counsel Across Key Disciplines
            </h2>
          </div>
          <Link
            href="/Practice_Areas"
            className="inline-flex items-center gap-2 font-bold text-accent transition-colors hover:text-heading"
          >
            View All Practice Areas <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {areas.map(({ Icon, title, subtitle, desc }, index) => (
            <Link
              key={title}
              href="/Practice_Areas"
              className={`group flex h-full flex-col justify-between gap-5 rounded-md border border-border bg-navy-alt p-6 transition-colors hover:border-accent ${
                index === areas.length - 1 && areas.length % 3 === 1
                  ? "lg:col-start-2"
                  : ""
              }`}
            >
              <div className="flex flex-col gap-4">
                <header className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-medium text-heading transition-colors group-hover:text-accent">
                      {title}
                    </h3>
                    <p className="text-xs font-bold text-accent">{subtitle}</p>
                  </div>
                  <Icon
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 text-accent"
                  />
                </header>
                <p className="text-sm leading-6 text-muted">{desc}</p>
              </div>
              <span className="flex items-center gap-2 border-t border-border pt-4 text-sm font-bold text-accent">
                View Practice Scope <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}