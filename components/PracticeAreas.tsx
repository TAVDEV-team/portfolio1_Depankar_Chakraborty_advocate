
"use client";
import Link from "next/link";
import { FaBalanceScale, FaGavel, FaFileInvoiceDollar, FaBuilding } from "react-icons/fa";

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

        <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          <div className="surface-card group flex h-full flex-col items-start gap-4 p-7 transition duration-200 hover:-translate-y-1">
            <div className="rounded-lg border border-border p-3">
              <FaBalanceScale aria-hidden="true" className="text-2xl text-accent" />
            </div>
            <h3 className="text-xl font-bold text-heading">Civil Law</h3>
            <p className="text-sm leading-6 text-muted">
              Property disputes, contracts, and civil litigation.
            </p>
            <Link href="/Practice_Areas" className="mt-auto pt-2 font-semibold text-accent hover:underline">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="surface-card group flex h-full flex-col items-start gap-4 p-7 transition duration-200 hover:-translate-y-1">
            <div className="rounded-lg border border-border p-3">
              <FaGavel aria-hidden="true" className="text-2xl text-accent" />
            </div>
            <h3 className="text-xl font-bold text-heading">Criminal Defense</h3>
            <p className="text-sm leading-6 text-muted">
              Strong defense for criminal cases.
            </p>
            <Link href="/Practice_Areas" className="mt-auto pt-2 font-semibold text-accent hover:underline">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="surface-card group flex h-full flex-col items-start gap-4 p-7 transition duration-200 hover:-translate-y-1">
            <div className="rounded-lg border border-border p-3">
              <FaFileInvoiceDollar aria-hidden="true" className="text-2xl text-accent" />
            </div>
            <h3 className="text-xl font-bold text-heading">Income Tax</h3>
            <p className="text-sm leading-6 text-muted">
              Tax planning, compliance, and dispute resolution.
            </p>
            <Link href="/Practice_Areas" className="mt-auto pt-2 font-semibold text-accent hover:underline">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="surface-card group flex h-full flex-col items-start gap-4 p-7 transition duration-200 hover:-translate-y-1">
            <div className="rounded-lg border border-border p-3">
              <FaBuilding aria-hidden="true" className="text-2xl text-accent" />
            </div>
            <h3 className="text-xl font-bold text-heading">Company Matters</h3>
            <p className="text-sm leading-6 text-muted">
              Corporate registration, compliance, and advisory.
            </p>
            <Link href="/Practice_Areas" className="mt-auto pt-2 font-semibold text-accent hover:underline">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}