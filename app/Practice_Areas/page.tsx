
"use client";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function PracticeAreas() {

  const areas = [
    {
      title: "Civil Litigation",
      desc: "Comprehensive representation for property disputes, contract enforcement, family law, and tort claims. We focus on protecting your rights and securing equitable resolutions through mediation or court proceedings.",
      points: [
        "Property & Real Estate",
        "Contractual Disputes",
        "Inheritance & Succession",
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
    {
      title: "Criminal Defense",
      desc: "Robust defense strategies for white-collar crimes, financial fraud, and complex criminal litigation. Our team ensures due process and provides vigorous advocacy at every stage of the legal system.",
      points: ["White Collar Crimes", "Bail & Trial Advocacy", "Appellate Practice"],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="12" r="2" strokeWidth="2" />
        </svg>
      ),
    },
    {
      title: "Income Tax",
      desc: "Expert tax planning and litigation services for individuals and corporations. We handle assessment proceedings, appeals before tribunals, and advisory on complex tax matters.",
      points: [
        "Tax Planning & Advisory",
        "Search & Seizure Cases",
        "Tax Appeals",
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
    {
      title: "Company Matters",
      desc: "Specialized legal guidance in corporate law including company formation, mergers, shareholder disputes, and regulatory compliance.",
      points: [
        "Mergers & Acquisitions",
        "Shareholder Disputes",
        "Corporate Compliance",
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
  ];

  return (
    <main>

      <Navbar />

      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-brand-surface py-14 text-center text-brand-ink sm:py-20 lg:py-24"
      >
        <Image
          src="/practice-areas.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-white/90"></div>
        <div className="site-container relative z-10">

          <p className="eyebrow mb-3">Focused legal representation</p>
          <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl md:text-5xl">
            Our Practice Areas
          </h1>

          <div className="mx-auto mb-6 mt-4 h-1 w-16 rounded-full bg-brand-gold"></div>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            Providing strategic legal counsel and dedicated representation
            across diverse legal matters with professionalism and integrity.
          </p>

        </div>
      </section>


      {/* Practice Areas Grid */}
      <section className="section-space bg-brand-surface">
        <div className="site-container">

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {areas.map((area) => (
            <div
              key={area.title}
              className="surface-card p-7 transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-8"
            >

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50 text-brand-navy">
                {area.icon}
              </div>

              <h3 className="mb-4 text-2xl font-bold tracking-tight text-brand-navy">
                {area.title}
              </h3>

              <p className="leading-7 text-slate-600">
                {area.desc}
              </p>

              <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
                {area.points.map((point) => (
                  <li key={point} className="flex items-center">
                    <span aria-hidden="true" className="mr-3 h-1.5 w-1.5 rounded-full bg-brand-gold"></span>
                    {point}
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="section-space bg-white text-center">

        <div className="site-container">

          <p className="eyebrow mb-3">Start with a conversation</p>
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Need Legal Assistance?
          </h2>

          <p className="mx-auto mb-10 mt-4 max-w-2xl text-lg leading-7 text-slate-600">
            Advocate Depankar Chakraborty is ready to assist you.
            Schedule a confidential consultation today.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href="tel:01715353165"
              className="button-secondary"
            >
              Call Now
            </a>

            <Link
              href="/Contact"
              className="button-primary border-brand-gold bg-brand-gold text-brand-navy hover:border-amber-300 hover:bg-amber-300"
            >
              Book Appointment
            </Link>

          </div>

        </div>

      </section>


      <Footer />

    </main>
  );
}