import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-navy text-body">
      <div className="site-container grid items-center gap-14 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <div>
          <h1 className="text-5xl leading-[1.05] text-heading sm:text-6xl lg:text-7xl">
            Legal counsel for individuals and businesses
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            Advocate Depankar Chakraborty handles civil, criminal, income tax and
            company matters in the Judge Court and High Court of Bangladesh.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/Contact" className="button-primary">Request a consultation</Link>
            <a href="tel:01715353165" className="button-secondary">Call 01715353165</a>
          </div>
          <dl className="mt-12 grid gap-6 border-t border-border pt-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-accent">Judge Court chamber</dt>
              <dd className="text-muted">Kailash Ghosh Lane, Kotwali, Dhaka</dd>
            </div>
            <div>
              <dt className="font-semibold text-accent">High Court chamber</dt>
              <dd className="text-muted">Shohrawardi Building, Chamber 8045</dd>
            </div>
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 border border-accent" />
          <Image
            src="/Rajib.webp"
            alt="Advocate Depankar Chakraborty"
            width={960}
            height={1280}
            priority
            sizes="(max-width: 1024px) 100vw, 448px"
            className="relative aspect-[4/5] w-full object-cover object-[center_25%]"
          />
        </div>
      </div>
    </section>
  );
}
