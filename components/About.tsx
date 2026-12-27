import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section className="border-y border-border bg-navy-alt text-body">
      <div className="site-container grid items-center gap-8 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="lg:col-span-5">
          <div className="rounded-md border border-border bg-navy p-2">
            <Image
              src="/Rajib.webp"
              alt="Portrait of Advocate Depankar Chakraborty"
              width={960}
              height={1280}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-80 w-full rounded object-cover object-top sm:h-96"
            />
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-7">
          <p className="eyebrow">Advocate · Judge Court</p>
          <h2 className="text-3xl font-medium leading-tight text-heading sm:text-4xl">
            Advocate Depankar Chakraborty
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-muted">
            Advocate Depankar Chakraborty provides representation in civil,
            criminal, income tax, and company matters. He is admitted as an
            Advocate of the Judge Court of Bangladesh.
          </p>

          <div className="grid gap-4 pt-1 sm:grid-cols-2">
            <div className="rounded border border-border bg-navy p-4">
              <h3 className="mb-2 font-bold text-heading">Education</h3>
              <p className="text-sm leading-6 text-muted">
                LL.B. (Honours), ASA University Bangladesh
              </p>
              <p className="text-sm leading-6 text-muted">
                LL.M., Jagannath University
              </p>
            </div>
            <div className="rounded border border-border bg-navy p-4">
              <h3 className="mb-2 font-bold text-heading">Court Admission</h3>
              <p className="text-sm leading-6 text-muted">
                Advocate, Judge Court of Bangladesh
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link href="/About" className="button-secondary">
              About the Advocate
            </Link>
            <Link
              href="/Practice_Areas"
              className="font-bold text-accent transition-colors hover:text-heading"
            >
              Explore Practice Areas <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
