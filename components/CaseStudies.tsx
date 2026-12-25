import Image from "next/image";

export default function CaseStudies() {
  return (
    <section className="section-space bg-navy-alt text-body">
      <div className="site-container">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="eyebrow mb-3">Results that matter</p>
          <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">
            Notable Success Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="surface-card overflow-hidden">
            <Image
              src="/lawyer.webp"
              alt="Legal documents and gavel representing constitutional law"
              width={600}
              height={400}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="aspect-video w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <p className="eyebrow">Constitutional law</p>
              <h3 className="mt-2 text-2xl font-bold text-heading">Rahman vs State</h3>
              <p className="mt-2 leading-7 text-muted">
                Landmark constitutional law case.
              </p>
            </div>
          </article>

          <article className="surface-card overflow-hidden">
            <Image
              src="/lawyer4.webp"
              alt="Corporate lawyers reviewing a business matter"
              width={1000}
              height={550}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="aspect-video w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <p className="eyebrow">Corporate matters</p>
              <h3 className="mt-2 text-2xl font-bold text-heading">TechCorp Dispute</h3>
              <p className="mt-2 leading-7 text-muted">
                Multi-million corporate case victory.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}