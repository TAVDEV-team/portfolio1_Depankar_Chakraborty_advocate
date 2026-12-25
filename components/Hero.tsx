
"use client";
import Link from "next/link";
import Image from "next/image"

export default function Hero() {
  return (
    <section className="section-space bg-white">
      <div className="site-container">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
          <div className="w-full space-y-6 text-center lg:w-1/2 lg:text-left">
            <div className="eyebrow inline-flex rounded-full bg-amber-50 px-4 py-2">
              Expert Legal Counsel in Bangladesh
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
            Justice for the{" "}
            <span className="text-brand-gold">
              Common Man
            </span>{" "}
            &{" "}
            <span className="text-brand-navy">
              Corporation
            </span>
          </h1>

            <p className="text-lg leading-8 text-slate-700">
            Professional legal services across the High Court and Supreme Court
            of Bangladesh.
          </p>

          <p className="leading-7 text-slate-600">
            Providing trustworthy and authoritative legal services for more than six years
            in civil, criminal, income tax, and company matters across the Judge Court 
            and High Court in Bangladesh.
          </p>

            <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row sm:gap-4 lg:justify-start">
            <Link href="/Contact" className="button-primary w-full sm:w-auto">
              Request a consultation <span aria-hidden="true">→</span>
            </Link>
            <Link href="/case-results" className="button-secondary w-full sm:w-auto">
              View Success Stories
            </Link>
          </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="relative h-80 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl shadow-slate-900/10 sm:h-[420px] lg:h-[520px]">
            <Image
              src="/Rajib.webp"
              alt="Advocate Depankar Chakraborty"
              width={960}
              height={1280}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover object-[center_30%]"
            />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}