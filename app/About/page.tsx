
"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image"

export default function About() {
  return (
    <main className="bg-white text-brand-ink antialiased">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-surface py-12 text-brand-ink sm:py-16 lg:py-20">
        <div className="site-container relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="text-center lg:text-left">
              <span className="eyebrow mb-4 inline-block text-amber-300">
                Establishing Justice Since 2020
              </span>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl md:text-5xl lg:text-6xl">
                Advocating for Your Rights with Integrity
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 lg:mx-0">
                Providing sophisticated legal counsel and dedicated representation to protect what matters most to you.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="group relative max-w-md rounded-2xl border border-white/15 bg-white/5 p-2 shadow-2xl">
                <div className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl border border-brand-gold/70 transition-transform group-hover:translate-x-1 group-hover:translate-y-1"></div>
                 <Image
                                            src="/Rajib.webp"
                                            alt="Portrait of Advocate Depankar Chakraborty"
                                            width={960}
                                            height={1280}
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 448px"
                                            className="h-auto w-full rounded-xl object-cover"
                                          />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-1/3 translate-x-1/2 skew-x-12 bg-white/[0.03]"></div>
      </section>

      {/* Bio Section */}
      <section className="section-space bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Bio Text */}
            <div className="lg:col-span-7">
              <p className="eyebrow mb-3">About the advocate</p>
              <h2 className="section-title">Firm Profile &amp; Philosophy</h2>
              <div className="mb-8 mt-4 h-1 w-16 rounded-full bg-brand-gold"></div>
              <div className="space-y-5 text-lg leading-8 text-slate-600">
                <p>
                  Advocate Depankar Chakraborty provides legal counsel and representation across civil, criminal, tax, and company matters in Bangladesh. His practice is grounded in integrity, clear communication, and a careful understanding of each client&apos;s needs.
                </p>
                <p>
                  Every matter deserves thoughtful preparation and a straightforward explanation of the available options. The focus is on building trust through responsive service and professional advocacy.
                </p>
              </div>

              {/* Education & Admissions */}
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            
            {/* Education */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-brand-navy">
                Education
              </h3>

              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2 text-brand-gold">•</span>
                  LL.B (Honours), Ahsanullah University
                </li>

                <li className="flex items-start">
                  <span className="mr-2 text-brand-gold">•</span>
                  LL.M, Jagannath University
                </li>
              </ul>
            </div>

            {/* Admissions */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-brand-navy">
                Admissions
              </h3>

              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2 text-brand-gold">•</span>
                  Advocate, Judge Court
                </li>
              </ul>
            </div>

          </div>
            </div>

            {/* Expertise Sidebar */}
            <div className="surface-card bg-brand-surface p-7 lg:col-span-5 lg:p-10">
              <h3 className="mb-6 text-2xl font-bold text-brand-navy">Expertise</h3>
              <ul className="space-y-4 text-black">
                {[
                  "CIVIL LAW",
                  "CRIMINAL DEFENSE",
                  "INCOME TAX",
                  "COMPANY MATTERS",
                ].map((item) => (
                  <li key={item} className="flex items-center justify-between border-b border-slate-200 py-3 last:border-0">
                    <span className="font-semibold">{item}</span>
                    <svg aria-hidden="true" className="h-5 w-5 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-space bg-brand-surface text-center text-brand-ink">
        <div className="site-container">
          <p className="eyebrow mb-3">Principles that guide our work</p>
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">Our Core Values</h2>
          <div className="mx-auto mb-12 mt-4 h-1 w-16 rounded-full bg-brand-gold"></div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: "Trust",
                desc: "Honesty is the cornerstone of our practice. We maintain complete transparency in every case.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Excellence",
                desc: "We strive for the highest standards of legal precision and professional performance.",
                icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
              },
              {
                title: "Dedication",
                desc: "Your case is our priority. We are tirelessly committed to achieving the best outcome.",
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
              },
            ].map((value) => (
              <div key={value.title} className="surface-card flex flex-col items-center p-7">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-brand-gold/30 bg-brand-gold/10">
                  <svg aria-hidden="true" className="h-7 w-7 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value.icon} />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-bold text-brand-navy">{value.title}</h3>
                <p className="text-sm leading-6 text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="section-space bg-brand-surface">
        <div className="surface-card mx-auto max-w-4xl p-6 text-center shadow-lg sm:p-10 lg:p-12">
          <p className="eyebrow mb-3">Confidential consultations</p>
          <h2 className="section-title mb-4">Discuss Your Case Today</h2>
          <p className="mx-auto mb-8 max-w-lg text-lg leading-7 text-slate-600">
            Confidential consultations available. Let us help you navigate your legal challenges with precision and care.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link href="/Contact"
              className="button-primary"
             
            >
              Schedule a Consultation
            </Link>
            <a
              className="button-secondary"
              href="tel:01715353165"
            >
              Contact 
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}