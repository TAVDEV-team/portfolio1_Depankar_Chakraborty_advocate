import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the advocates and legal professionals supporting our clients across Bangladesh.",
};

const teamMembers = [
  {
    name: "Advocate Depankar Chakraborty",
    role: "Advocate",
    practice: "Civil, Criminal & Company Law",
    image: "/Rajib.webp",
  },
  {
    name: "Nadia Rahman",
    role: "Associate Advocate",
    practice: "Family & Civil Litigation",
    image: "/lawyer1.webp",
  },
  {
    name: "Tanvir Hasan",
    role: "Junior Advocate",
    practice: "Criminal Defense",
    image: "/lawyer3.webp",
  },
  {
    name: "Meherun Nahar",
    role: "Legal Consultant",
    practice: "Corporate & Tax Matters",
    image: "/lawyer4.webp",
  },
  {
    name: "Arif Mahmud",
    role: "Associate Advocate",
    practice: "Property & Inheritance",
    image: "/lawyer5.jpg",
  },
  {
    name: "Farzana Akter",
    role: "Legal Research Associate",
    practice: "Case Research & Documentation",
    image: "/lawyer.webp",
  },
];

export default function TeamPage() {
  return (
    <main className="bg-navy text-body antialiased">
      <Navbar />

      <section className="relative overflow-hidden border-b border-border bg-navy py-14 text-center sm:py-20 lg:py-24">
        <div className="site-container relative z-10">
          <p className="eyebrow mb-3">The people behind the advocacy</p>
          <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-heading sm:text-4xl md:text-5xl">
            Our Legal Team
          </h1>
          <div className="mx-auto mb-6 mt-4 h-1 w-16 rounded-full bg-accent" />
          <p className="mx-auto max-w-2xl text-lg leading-8 text-muted">
            Experienced professionals working together to provide clear,
            responsive, and dependable legal representation.
          </p>
        </div>
      </section>

      <section className="section-space bg-navy-alt">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="surface-card group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1"
              >
                <div className="overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    width={800}
                    height={600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <p className="mb-2 text-sm font-medium text-muted">
                    {member.role}
                  </p>
                  <h2 className="text-xl font-bold text-heading">
                    {member.name}
                  </h2>
                  <p className="mt-3 border-t border-border pt-4 text-sm leading-6 text-muted">
                    {member.practice}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-navy text-center">
        <div className="site-container">
          <p className="eyebrow mb-3">Work with our team</p>
          <h2 className="section-title">Ready to Discuss Your Case?</h2>
          <p className="mx-auto mb-8 mt-4 max-w-2xl text-lg leading-7 text-muted">
            Schedule a confidential consultation and speak with the right
            legal professional for your needs.
          </p>
          <Link href="/Contact" className="button-primary">
            Schedule a Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
