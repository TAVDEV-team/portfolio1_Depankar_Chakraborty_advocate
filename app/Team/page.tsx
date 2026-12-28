import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { teamMembers } from "./teamData";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the advocates and legal professionals supporting our clients across Bangladesh.",
};

export default function TeamPage() {
  return (
    <main className="bg-navy text-body antialiased">
      <Navbar />

      <section className="border-b border-border bg-navy-alt">
        <div className="site-container py-12 sm:py-16">
          <p className="eyebrow mb-4">Our Advocates</p>
          <h1 className="max-w-4xl text-4xl font-medium leading-tight text-heading sm:text-5xl">
            Leadership &amp; Legal Associates
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
            Our chambers unite senior trial counsel, corporate advisors, and
            specialist researchers to deliver coordinated representation across
            every stage of a matter.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="site-container">
          <Link
            href="/About"
            aria-label="View full profile for Adv. Depankar Chakraborty Rajib"
            className="group grid grid-cols-1 items-center gap-8 rounded-md border border-border bg-navy-alt p-6 transition-colors hover:border-accent sm:p-8 lg:grid-cols-12 lg:p-10"
          >
            <div className="lg:col-span-4">
              <Image
                src="/rajib2.jpg"
                alt="Adv. Depankar Chakraborty Rajib"
                width={960}
                height={1280}
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="h-72 w-full rounded object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-5 lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                <div className="flex flex-col gap-1">
                  <p className="eyebrow">Founder &amp; Managing Partner</p>
                  <h2 className="mt-1 text-3xl font-medium leading-tight text-heading sm:text-4xl">
                    Adv. Depankar Chakraborty Rajib
                  </h2>
                </div>
                <span className="rounded border border-border bg-navy px-3 py-1.5 text-xs font-bold tabular-nums text-accent">
                  Bar Enrollment 2004
                </span>
              </div>

              <p className="max-w-3xl text-lg leading-8 text-muted">
                Adv. Depankar Chakraborty Rajib leads the firm&apos;s High Court
                litigation, civil title and injunction practice, and
                constitutional writ petitions. He regularly advises institutional
                boards and family trusts on high-value dispute strategy.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  ["Primary Focus", "Civil & Constitutional"],
                  ["Jurisdiction", "High Court & Tribunals"],
                  ["Qualifications", "LL.M., Bar-at-Law"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 rounded border border-border bg-navy p-4"
                  >
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-accent">
                      {label}
                    </span>
                    <span className="font-bold text-heading">{value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <span className="button-primary">View Full Profile</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="site-container">
          <div className="mb-8">
            <p className="eyebrow mb-2">Senior Partners &amp; Junior Associates</p>
            <h2 className="text-3xl font-medium text-heading">Chambers Counsel</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <Link
                key={member.name}
                href={`/Team/${member.slug}`}
                aria-label={`View profile for ${member.name}`}
                className={`p-6 group flex h-full flex-col overflow-hidden rounded-md border border-border bg-navy-alt transition-colors hover:border-accent ${
                  index === teamMembers.length - 1 && teamMembers.length % 3 === 1
                    ? "lg:col-start-2"
                    : ""
                }`}
              >
                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  width={1500}
                  height={1000}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-80 w-full object-cover object-top"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-medium text-heading">
                    {member.name}
                  </h3>
                  <p className="mt-2 min-h-10 text-sm font-bold leading-5 text-accent">
                    {member.role}
                  </p>
                  <footer className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="text-xs font-bold tabular-nums text-muted">
                    {member.experience}
                  </span>
                    <span className="text-sm font-bold text-accent transition-colors group-hover:text-heading">
                      View Profile
                    </span>
                  </footer>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
