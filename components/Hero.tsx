
"use client";
import Link from "next/link";
import Image from "next/image"

export default function Hero() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">

      <div className="container mx-auto px-4">

        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

          <div className="w-full lg:w-1/2 space-y-5 sm:space-y-8 text-center lg:text-left">

            <div className="inline-block text-blue-900 text-sm font-semibold bg-sky-100/60 px-4 py-1 rounded-full">
              Expert Legal Counsel in Bangladesh
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-black">
            Justice for the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-blue-500">
              Common Man
            </span>{" "}
            &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-800">
              Corporation
            </span>
          </h1>

            <p className="text-slate-600">
            Professional legal services across the High Court and Supreme Court
            of Bangladesh.
          </p>

          <p className="text-slate-600 mt-2">
            Providing trustworthy and authoritative legal services for over 6+ years 
            in civil, criminal, income tax, and company matters across the Judge Court 
            and High Court in Bangladesh.
          </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">

            <Link href="/Contact" className="w-full sm:w-auto bg-blue-800 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-semibold hover:bg-blue-950 transition">
              Request Consultation →
            </Link>

            <Link href="/case-results" className="w-full sm:w-auto bg-white text-blue-900 border border-blue-900 px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-semibold hover:bg-blue-50 transition">
              View Success Stories
            </Link>

          </div>

          </div>

          <div className="w-full lg:w-1/2">

            <div className="rounded-2xl h-72 sm:h-[420px] lg:h-[500px] overflow-hidden">
            <Image
              src="/rajib1.jpg"
              alt="Advocate Rajib"
              width={500}
              height={500}
              className="object-cover w-full h-full"
            />
          </div>

          </div>

        </div>

      </div>

    </section>
  );
}