"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  FaBalanceScale,
  FaBuilding,
  FaFileInvoiceDollar,
  FaGavel,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type PracticeArea = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  eyebrow: string;
  detail: string;
  matters: string[];
  action: string;
  Icon: IconType;
};

const practiceAreas: PracticeArea[] = [
  {
    id: "civil",
    title: "Civil Law",
    subtitle: "Property, Contracts & Litigation",
    summary:
      "Support with property disputes, contract enforcement, injunctions, and civil court proceedings.",
    eyebrow: "Civil Law & Litigation",
    detail:
      "We represent clients in civil disputes and help them understand their legal options at every stage, from reviewing documents and preparing claims to court representation and appeals.",
    matters: [
      "Property, ownership, and inheritance disputes",
      "Contract enforcement and money recovery",
      "Injunctions and other civil remedies",
      "Civil suits, appeals, and revision matters",
    ],
    action: "Discuss a Civil Law Matter",
    Icon: FaBalanceScale,
  },
  {
    id: "criminal",
    title: "Criminal Defense",
    subtitle: "Bail, Trial & Criminal Appeals",
    summary:
      "Legal representation and defense through investigation, bail proceedings, trial, and appeal.",
    eyebrow: "Criminal Law",
    detail:
      "We advise and represent clients facing criminal allegations, explain the legal process, and prepare a defense for the relevant stage of the case.",
    matters: [
      "Bail and pre-trial applications",
      "Defense representation during trial",
      "Criminal complaints and case proceedings",
      "Criminal appeals and related applications",
    ],
    action: "Discuss a Criminal Matter",
    Icon: FaGavel,
  },
  {
    id: "income-tax",
    title: "Income Tax",
    subtitle: "Tax Advice, Assessment & Appeals",
    summary:
      "Guidance with individual and business tax matters, assessment proceedings, compliance, and disputes.",
    eyebrow: "Income Tax Matters",
    detail:
      "We help individuals and businesses navigate income tax requirements, respond to assessment issues, and pursue available remedies when a tax matter is disputed.",
    matters: [
      "Income tax advice and compliance",
      "Assistance with assessment proceedings",
      "Tax notices and dispute responses",
      "Tax appeals and related representation",
    ],
    action: "Discuss a Tax Matter",
    Icon: FaFileInvoiceDollar,
  },
  {
    id: "company",
    title: "Company Matters",
    subtitle: "Corporate Advice & Compliance",
    summary:
      "Legal assistance for company formation, business agreements, shareholder issues, and regulatory obligations.",
    eyebrow: "Company & Commercial Law",
    detail:
      "We provide legal support for companies and business owners on corporate documentation, governance, compliance, and disputes that arise during business operations.",
    matters: [
      "Company formation and corporate documentation",
      "Shareholder and director disputes",
      "Commercial contracts and agreements",
      "Corporate compliance and advisory",
    ],
    action: "Discuss a Company Matter",
    Icon: FaBuilding,
  },
];

export default function PracticeAreas() {
  const [selectedArea, setSelectedArea] = useState(practiceAreas[0]);
  const detailsRef = useRef<HTMLElement>(null);

  return (
    <main className="bg-navy text-body antialiased">
      <Navbar />

      <section className="border-b border-border bg-navy-alt">
        <div className="site-container flex flex-col gap-4 py-12 sm:py-16">
          <p className="eyebrow">Practice Directory</p>
          <h1 className="max-w-4xl text-4xl font-medium leading-tight text-heading sm:text-5xl">
            Specialized Legal Disciplines
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-muted">
            Select a practice area to learn about its scope, the matters we
            handle, and how our chambers can assist.
          </p>
        </div>
      </section>

      <section className="site-container grid items-start gap-8 py-12 lg:grid-cols-12 lg:py-16">
        <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-5 lg:col-span-7">
          {practiceAreas.map((area) => {
            const isSelected = selectedArea.id === area.id;

            return (
              <button
                key={area.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedArea(area);
                  if (window.matchMedia("(max-width: 1023px)").matches) {
                    detailsRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
                className={`group flex h-full flex-col justify-between gap-3 rounded-md border p-4 text-left transition-colors sm:gap-4 sm:p-6 ${
                  isSelected
                    ? "border-accent bg-navy-alt"
                    : "border-border bg-navy-alt hover:border-accent"
                }`}
              >
                <header className="flex items-start justify-between gap-2 sm:gap-4">
                  <div className="flex flex-col gap-1">
                    <h2
                      className={`text-base font-medium transition-colors sm:text-xl ${
                        isSelected
                          ? "text-accent"
                          : "text-heading group-hover:text-accent"
                      }`}
                    >
                      {area.title}
                    </h2>
                    <p className="hidden text-xs font-bold text-muted sm:block">
                      {area.subtitle}
                    </p>
                  </div>
                  <area.Icon
                    aria-hidden="true"
                    className="mt-1 h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6"
                  />
                </header>
                <p className="hidden text-sm leading-6 text-muted sm:block">
                  {area.summary}
                </p>
                <span className="flex items-center gap-2 pt-1 text-sm font-bold text-accent">
                  <span className="sm:hidden">Details</span>
                  <span className="hidden sm:inline">Inspect Scope</span>
                  <span aria-hidden="true">→</span>
                </span>
              </button>
            );
          })}
        </div>

        <aside
          ref={detailsRef}
          aria-live="polite"
          className="scroll-mt-24 flex flex-col gap-6 rounded-md border border-accent bg-navy-alt p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
        >
          <div className="flex flex-col gap-2 border-b border-border pb-4">
            <p className="eyebrow">{selectedArea.eyebrow}</p>
            <h2 className="text-2xl font-medium text-heading sm:text-3xl">
              {selectedArea.title}
            </h2>
          </div>

          <p className="text-sm leading-7 text-muted">{selectedArea.detail}</p>

          <div className="flex flex-col gap-3">
            <h3 className="eyebrow">Core Matters Handled</h3>
            <ul className="flex flex-col gap-3">
              {selectedArea.matters.map((matter) => (
                <li
                  key={matter}
                  className="flex items-start gap-3 text-sm leading-6 text-body"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent"
                  >
                    ✓
                  </span>
                  <span>{matter}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <Link href="/Contact" className="button-primary w-full">
              {selectedArea.action}
            </Link>
            <Link href="/Contact" className="button-secondary w-full">
              Discuss This Practice Area
            </Link>
          </div>
        </aside>
      </section>

      <Footer />
    </main>
  );
}
