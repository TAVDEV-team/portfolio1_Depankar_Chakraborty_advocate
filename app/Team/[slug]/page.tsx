import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { teamMembers } from "../teamData";

type ProfilePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return teamMembers.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: ProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = teamMembers.find((item) => item.slug === slug);

  if (!member) return { title: "Team Member Not Found" };

  return {
    title: member.name,
    description: `${member.role}. ${member.summary}`,
  };
}

export default async function TeamMemberPage({ params }: ProfilePageProps) {
  const { slug } = await params;
  const member = teamMembers.find((item) => item.slug === slug);

  if (!member) notFound();

  return (
    <main className="bg-navy text-body antialiased">
      <Navbar />

      <section className="border-b border-border bg-navy-alt">
        <div className="site-container py-10 sm:py-14">
          <Link
            href="/Team"
            className="mb-6 inline-flex text-sm font-bold text-accent transition-colors hover:text-heading"
          >
            ← Back to Our Team
          </Link>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Image
                src={member.image}
                alt={`Portrait of ${member.name}`}
                width={1200}
                height={800}
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="h-[32rem] w-full rounded-md border border-border object-cover object-top"
              />
            </div>

            <div className="lg:col-span-8">
              <p className="eyebrow mb-3">{member.role}</p>
              <h1 className="text-4xl font-medium leading-tight text-heading sm:text-5xl">
                {member.name}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
                {member.summary}
              </p>

              <div className="mt-6 rounded border border-border bg-navy p-5">
                <h2 className="text-lg font-bold text-heading">
                  Contact Details
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${member.email}`}
                      className="break-all text-sm font-bold text-accent hover:underline"
                    >
                      {member.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-muted">
                      Office phone
                    </p>
                    <a
                      href={`tel:${member.phone}`}
                      className="text-sm font-bold text-accent hover:underline"
                    >
                      {member.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded border border-border bg-navy px-4 py-2 text-sm font-bold text-accent">
                  {member.experience}
                </span>
                <Link href="/Contact" className="button-primary">
                  Schedule Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow mb-3">Professional Profile</p>
              <h2 className="section-title">Experience &amp; Approach</h2>
              <div className="mt-6 space-y-5 text-lg leading-8 text-muted">
                {member.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="surface-card h-fit p-7 lg:col-span-4">
              <h2 className="mb-5 text-2xl font-bold text-heading">
                Areas of Focus
              </h2>
              <ul className="space-y-3">
                {member.expertise.map((item) => (
                  <li
                    key={item}
                    className="border-b border-border pb-3 text-sm font-bold text-body last:border-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <h2 className="mb-5 mt-8 text-xl font-bold text-heading">
                Education
              </h2>
              <ul className="space-y-3 text-sm text-muted">
                {member.education.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
