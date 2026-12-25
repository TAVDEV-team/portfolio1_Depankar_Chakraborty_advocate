import React from "react";

const CaseHero: React.FC = () => {
  return (
    <section className="border-b border-border bg-navy py-16 text-body sm:py-20">
      <div className="site-container text-center">
        <span className="eyebrow">
          Proven Legal Performance
        </span>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-5xl md:text-6xl">
          Case Results
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted">
          Real outcomes from six years of legal practice in the Bangladeshi Judge Court —
          demonstrating strategic advocacy, precision, and consistent client success.
        </p>
      </div>

    </section>
  );
};

export default CaseHero;