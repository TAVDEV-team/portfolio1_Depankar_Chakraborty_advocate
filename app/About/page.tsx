import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaBookOpen, FaComments, FaLock } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Advocate Depankar Chakraborty",
  description:
    "Learn about Advocate Depankar Chakraborty's background, legal practice, education, and approach to client representation in Bangladesh.",
};

const standards = [
  {
    title: "Careful Preparation",
    description:
      "He reviews the facts and documents closely, researches the relevant law, and prepares each matter with care.",
    Icon: FaBookOpen,
  },
  {
    title: "Confidential Service",
    description:
      "He treats client information and sensitive legal matters with discretion and professional care.",
    Icon: FaLock,
  },
  {
    title: "Clear Communication",
    description:
      "He explains legal options, next steps, and case developments in clear, straightforward language.",
    Icon: FaComments,
  },
];

export default function About() {
  return (
    <main className="bg-navy text-body antialiased">
      <Navbar />

      <section className="border-b border-border bg-navy-alt">
        <div className="site-container grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="eyebrow">Legal Advocate · Bangladesh</p>
            <h1 className="max-w-3xl text-4xl font-medium leading-tight text-heading sm:text-5xl">
              Advocate Depankar Chakraborty
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              Providing thoughtful legal counsel and representation in civil,
              criminal, income tax, and company matters. His practice is grounded
              in careful preparation, integrity, and clear communication.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-md border border-border bg-navy p-2">
              <Image
                src="/Rajib.webp"
                alt="Portrait of Advocate Depankar Chakraborty"
                width={960}
                height={1280}
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-72 w-full rounded object-cover object-top sm:h-80"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="site-container grid gap-8 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-3">About the Advocate</p>
          <h2 className="text-3xl font-medium leading-tight text-heading sm:text-4xl">
            A Practice Grounded in Preparation and Integrity
          </h2>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-8">
          <p className="text-lg leading-8 text-muted">
            Advocate Depankar Chakraborty provides legal counsel across civil,
            criminal, income tax, and company matters. Every case begins with
            understanding the client&apos;s circumstances and reviewing the
            relevant facts before discussing possible legal options.
          </p>
          <p className="text-base leading-7 text-muted">
            He believes clients deserve clear advice, careful preparation, and
            professional advocacy throughout their matter. His aim is to help
            each client understand the process and make informed decisions.
          </p>

          <div className="mt-3 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 text-lg font-medium text-heading">Education</h3>
              <ul className="space-y-2 text-sm leading-6 text-muted">
                <li>LL.B. (Honours), ASA University Bangladesh</li>
                <li>LL.M., Jagannath University</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-medium text-heading">
                Professional Admission
              </h3>
              <p className="text-sm leading-6 text-muted">Advocate, Judge Court</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-navy-alt">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <div className="mb-8 flex flex-col gap-2 sm:mb-10">
            <p className="eyebrow">Professional Standards</p>
            <h2 className="text-3xl font-medium text-heading sm:text-4xl">
              How He Serves Every Client
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {standards.map(({ Icon, title, description }) => (
              <article
                key={title}
                className="flex h-full flex-col gap-4 rounded-md border border-border bg-navy p-6"
              >
                <Icon aria-hidden="true" className="h-7 w-7 text-accent" />
                <h3 className="text-xl font-medium text-heading">{title}</h3>
                <p className="text-sm leading-6 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container py-14 sm:py-16 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-md border border-border bg-navy-alt p-6 sm:p-8 lg:flex-row lg:items-center lg:p-10">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="eyebrow">Consult Advocate Depankar Chakraborty</p>
            <h2 className="text-2xl font-medium text-heading sm:text-3xl">
              Discuss Your Legal Matter
            </h2>
            <p className="text-base leading-7 text-muted">
              Learn more about his areas of practice or schedule a confidential
              consultation.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/Practice_Areas" className="button-secondary">
              View Practice Areas
            </Link>
            <Link href="/Contact" className="button-primary">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
