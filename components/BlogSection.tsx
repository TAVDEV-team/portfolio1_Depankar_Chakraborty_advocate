import Image from "next/image";

export default function BlogSection() {
  return (
    <section className="section-space bg-brand-surface">
      <div className="site-container">
        <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-3">Knowledge and perspective</p>
            <h2 className="section-title">Legal Insights</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article className="surface-card overflow-hidden">
            <Image
              src="/lawyer3.webp"
              alt="Office meeting about labor law amendments"
              width={500}
              height={300}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="aspect-video w-full object-cover"
            />
            <h3 className="p-5 text-lg font-bold text-brand-ink">Labor Law Amendments</h3>
          </article>

          <article className="surface-card overflow-hidden">
            <Image
              src="/lawyer4.webp"
              alt="Legal professional reviewing a land registration document"
              width={1000}
              height={550}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="aspect-video w-full object-cover"
            />
            <h3 className="p-5 text-lg font-bold text-brand-ink">Land Registration Guide</h3>
          </article>

          <article className="surface-card overflow-hidden">
            <Image
              src="/lawyer.webp"
              alt="Legal documents representing intellectual property"
              width={500}
              height={300}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="aspect-video w-full object-cover"
            />
            <h3 className="p-5 text-lg font-bold text-brand-ink">Intellectual Property</h3>
          </article>
        </div>
      </div>
    </section>
  );
}