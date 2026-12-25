import React from "react";
import Image from "next/image";

const CaseHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-brand-surface py-16 sm:py-20">
      <Image
        src="/case.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlay */}
      <div aria-hidden="true" className="absolute inset-0 bg-white/90"></div>

      {/* Content */}
      <div className="site-container relative z-10 text-center">
        <span className="eyebrow">
          Proven Legal Performance
        </span>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl md:text-6xl">
          Case Results
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Real outcomes from six years of legal practice in the Bangladeshi Judge Court —
          demonstrating strategic advocacy, precision, and consistent client success.
        </p>
      </div>

    </section>
  );
};

export default CaseHero;