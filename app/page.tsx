import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import PracticeAreas from "@/components/PracticeAreas"
import Footer from "@/components/Footer"
import Link from "next/link"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <PracticeAreas />
      <About />
      <section className="bg-navy text-body">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <div className="mb-8 flex flex-col gap-2 sm:mb-10">
            <p className="eyebrow">Visit or Get in Touch</p>
            <h2 className="text-3xl font-medium text-heading sm:text-4xl">
              Chambers &amp; Contact
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="surface-card h-full p-6">
              <h3 className="mb-4 text-xl font-medium text-heading">
                Judge Court Chamber
              </h3>
              <address className="text-sm not-italic leading-6 text-muted">
                Ajimunnessa Bhavan 5/1
                <br />
                Kailash Ghosh Lane
                <br />
                Room 2003 (1st Floor)
                <br />
                Kotwali, Dhaka-1100
              </address>
            </article>

            <article className="surface-card h-full p-6">
              <h3 className="mb-4 text-xl font-medium text-heading">
                High Court Chamber
              </h3>
              <address className="text-sm not-italic leading-6 text-muted">
                Chamber 8045 (7th Floor)
                <br />
                Shohrawardi Building
                <br />
                Supreme Court Bar Association
              </address>
            </article>

            <article className="surface-card h-full p-6">
              <h3 className="mb-4 text-xl font-medium text-heading">
                Direct Contact
              </h3>
              <div className="space-y-4 text-sm">
                <p>
                  <span className="mb-1 block text-muted">Phone</span>
                  <a
                    href="tel:01715353165"
                    className="font-semibold text-accent hover:text-heading"
                  >
                    01715353165
                  </a>
                </p>
                <p>
                  <span className="mb-1 block text-muted">Email</span>
                  <a
                    href="mailto:crajib8844@gmail.com"
                    className="break-all font-semibold text-accent hover:text-heading"
                  >
                    crajib8844@gmail.com
                  </a>
                </p>
                <Link
                  href="/Contact"
                  className="inline-flex font-semibold text-accent hover:text-heading"
                >
                  Request a Consultation <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}