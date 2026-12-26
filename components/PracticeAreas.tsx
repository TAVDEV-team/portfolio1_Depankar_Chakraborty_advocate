
"use client";
import Link from "next/link";
import { FaBalanceScale, FaGavel, FaFileInvoiceDollar, FaBuilding } from "react-icons/fa";

const areas = [
  { Icon: FaBalanceScale, title: "Civil Law", desc: "Property disputes, contracts, and civil litigation." },
  { Icon: FaGavel, title: "Criminal Defense", desc: "Strong defense for criminal cases." },
  { Icon: FaFileInvoiceDollar, title: "Income Tax", desc: "Tax planning, compliance, and dispute resolution." },
  { Icon: FaBuilding, title: "Company Matters", desc: "Corporate registration, compliance, and advisory." },
];

export default function PracticeAreas() {
  return (
    <section className="section-space bg-navy text-body">
      <div className="site-container">
        <div className="relative mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <p className="eyebrow mb-3">
            Trusted counsel. Focused advocacy.
          </p>

          <h2 className="section-title">
            Practice Areas
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base">
            Clear, dependable legal representation for individuals and businesses across Bangladesh.
          </p>
        </div>

        <ul className="mx-auto max-w-4xl border-t border-border">
          {areas.map(({ Icon, title, desc }) => (
            <li key={title} className="border-b border-border">
              <Link href="/Practice_Areas" className="group grid grid-cols-[2.5rem_1fr] items-center gap-x-4 py-7 sm:grid-cols-[3rem_14rem_1fr]">
                <Icon aria-hidden="true" className="text-2xl text-accent" />
                <h3 className="text-2xl text-heading transition-colors group-hover:text-accent">{title}</h3>
                <p className="col-start-2 text-muted sm:col-start-3">{desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}