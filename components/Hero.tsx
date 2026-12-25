
"use client";
import Link from "next/link";
import Image from "next/image"

export default function Hero() {
  return (
    <section className="section-space bg-navy text-body">
      <div className="site-container">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
          <div className="w-full space-y-6 text-center lg:w-1/2 lg:text-left">
            <div className="eyebrow inline-flex rounded-full border border-border px-4 py-2">
              Expert Legal Counsel in Bangladesh
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Legal counsel for individuals and businesses
            </h1>

            <p className="text-lg leading-8 text-muted">
            Professional legal services across the High Court and Supreme Court
            of Bangladesh.
          </p>

          <p className="leading-7 text-muted">
            Providing trustworthy and authoritative legal services for more than six years
            in civil, criminal, income tax, and company matters across the Judge Court 
            and High Court in Bangladesh.
          </p>

            <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row sm:gap-4 lg:justify-start">
            <Link href="/Contact" className="button-primary w-full sm:w-auto">
              Request a consultation <span aria-hidden="true">→</span>
            </Link>
          </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="relative h-80 overflow-hidden rounded-2xl border border-border sm:h-[420px] lg:h-[520px]">
            <Image
              src="/Rajib.jpg"
              alt="Advocate Depankar Chakraborty"
              width={960}
              height={1280}
              priority
              // sizes="(max-width: 1024px) 100vw, 50vw"
              // className="h-full w-full object-cover object-[center_30%]"
            />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}