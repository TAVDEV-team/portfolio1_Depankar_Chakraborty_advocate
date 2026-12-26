import Link from "next/link";
import Image from "next/image";
import { FaBalanceScale } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="border-b border-border bg-navy-alt text-body">
      <div className="site-container grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="lg:col-span-7">
          <div className="mb-2 inline-flex items-center gap-2 self-start rounded border border-border bg-navy px-3 py-1.5">
            <FaBalanceScale aria-hidden="true" className="text-accent" />
            <span className="eyebrow">Advocate · Judge Court, Bangladesh</span>
          </div>
          <h1 className="mt-3 max-w-3xl text-4xl leading-tight text-heading sm:text-5xl lg:text-6xl">
            Principled Advocacy. Clear Counsel.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Advocate Depankar Chakraborty represents clients in civil,
            criminal, income tax, and company matters before courts in
            Bangladesh.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/Contact" className="button-primary">
              Request a Consultation
            </Link>
            <Link href="/Practice_Areas" className="button-secondary">
              Explore Practice Areas
            </Link>
          </div>
          <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-border pt-5">
            <div>
              <dt className="text-2xl font-medium tabular-nums text-accent sm:text-3xl">
                4
              </dt>
              <dd className="text-xs leading-5 text-muted sm:text-sm">
                Practice Areas
              </dd>
            </div>
            <div>
              <dt className="text-2xl font-medium tabular-nums text-accent sm:text-3xl">
                2
              </dt>
              <dd className="text-xs leading-5 text-muted sm:text-sm">
                Chamber Locations
              </dd>
            </div>
            <div>
              <dt className="text-xl font-medium text-accent sm:text-2xl">
                LL.B. + LL.M.
              </dt>
              <dd className="text-xs leading-5 text-muted sm:text-sm">
                Legal Education
              </dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-md border border-border bg-navy p-2">
            <Image
              src="/law.jpeg"
              alt="Gavel, scales of justice, and law books"
              width={662}
              height={463}
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="aspect-[10/7] w-full rounded object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
