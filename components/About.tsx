import Image from "next/image"

export default function About() {
  return (
    <section className="section-space bg-brand-surface">
      <div className="site-container">
        <div className="flex flex-col items-center gap-10 md:flex-row lg:gap-16">
          <div className="w-full md:w-1/3">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 shadow-lg">
              <Image
                            src="/Rajib.webp"
                            alt="Portrait of Advocate Depankar Chakraborty"
                            width={960}
                            height={1280}
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="h-full w-full object-cover object-[center_25%]"
                          />
            </div>
          </div>

          <div className="w-full space-y-6 md:w-2/3">
            <p className="eyebrow">A trusted advocate in Bangladesh</p>
            <h2 className="section-title">
              Meet Adv. Depankar Chakraborty
            </h2>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-brand-navy">
              SENIOR ADVOCATE, JUDGE COURT
            </h3>

            <p className="leading-7 text-slate-600">
            With 6 years of dedicated practice in the Bangladesh legal system, 
            Advocate Depankar Chakraborty has established a reputation for integrity 
            and an uncompromising pursuit of justice. Specializing in Constitutional 
            and corporate law, he has successfully represented both high-profile 
            corporate entities and individuals in complex legal disputes.
          </p>

            <div className="grid grid-cols-2 gap-4 pt-2">

              <div className="surface-card p-5">
                <div className="text-3xl font-bold text-brand-navy">6+</div>
                <p className="mt-1 text-sm text-slate-500">Years Experience</p>
              </div>

              <div className="surface-card p-5">
                <div className="text-xl font-bold text-brand-navy">Client-first</div>
                <p className="mt-1 text-sm text-slate-500">Guidance and communication</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}