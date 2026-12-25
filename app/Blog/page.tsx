import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Image from "next/image"
import Link from "next/link"

export default function BlogPage() {
  return (
    <main className="bg-navy text-body antialiased">

      <Navbar />

      {/* HERO SECTION */}
      <section className="border-b border-border bg-navy py-14 text-body sm:py-20">

        <div className="site-container relative z-10">

          <span className="eyebrow inline-block rounded-full border border-border px-4 py-2">
            Featured Insight
          </span>

          <h1 className="mt-6 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-heading sm:text-4xl md:text-5xl lg:text-6xl">
            Navigating New Compliance Standards in Corporate Governance
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            An in-depth analysis of the 2024 regulatory shifts affecting
            multinational corporations and domestic enterprises alike.
          </p>

          <Link
            href="/blog/compliance-governance"
            className="mt-6 inline-flex min-h-12 items-center font-semibold text-accent underline underline-offset-8 transition hover:text-heading"
          >
            Read Full Article →
          </Link>

        </div>
      </section>


      {/* BLOG CONTENT */}
      <section className="section-space bg-navy-alt">
        <div className="site-container">

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">

          {/* BLOG POSTS */}
          <div className="space-y-8 lg:w-2/3">

            <h2 className="section-title border-b border-border pb-5 text-2xl">
              Latest Legal Updates
            </h2>


            {/* ARTICLE 1 */}
            <article className="surface-card flex flex-col gap-6 p-5 sm:p-6 md:flex-row">

              <div className="relative aspect-video overflow-hidden rounded-lg md:h-48 md:w-1/3 md:shrink-0">

                <Image
                                                      src="/family.webp"
                                                      alt="Family law consultation"
                                                      width={512}
                                                      height={512}
                                                      sizes="(max-width: 768px) 100vw, 33vw"
                                                      className="object-cover w-full h-full"
                                                    />

              </div>

              <div className="space-y-3 md:w-2/3">

                <div className="eyebrow">
                  Family Law • Oct 24, 2023
                </div>

                <h3 className="text-xl font-bold leading-snug text-heading sm:text-2xl">
                  Understanding Asset Division in High-Net-Worth Divorces
                </h3>

                <p className="leading-7 text-muted">
                  Exploring the complexities of private equity valuation and
                  international property holdings during marital dissolution.
                </p>

                <p className="text-sm font-medium text-muted">
                  Elizabeth Montgomery
                </p>

              </div>

            </article>


            {/* ARTICLE 2 */}
            <article className="surface-card flex flex-col gap-6 p-5 sm:p-6 md:flex-row">

              <div className="relative h-48 overflow-hidden rounded-lg md:w-1/3 md:shrink-0">

                <Image
                                                      src="/litigation.webp"
                                                      alt="Courtroom hearing for civil litigation"
                                                      width={1200}
                                                      height={800}
                                                      sizes="(max-width: 768px) 100vw, 33vw"
                                                      className="object-cover w-full h-full"
                                                    />

              </div>

              <div className="space-y-3 md:w-2/3">

                <div className="eyebrow">
                  Litigation • Oct 19, 2023
                </div>

                <h3 className="text-xl font-bold leading-snug text-heading sm:text-2xl">
                  The Impact of AI Evidence in Modern Civil Litigation
                </h3>

                <p className="leading-7 text-muted">
                  How courts are adapting to AI-generated evidence and the
                  ethical implications for legal practitioners.
                </p>

                <p className="text-sm font-medium text-muted">
                  Marcus V. Thorne
                </p>

              </div>

            </article>
            {/* ARTICLE 3 */}
<article className="surface-card flex flex-col gap-6 p-5 sm:p-6 md:flex-row">
  <div className="relative aspect-video overflow-hidden rounded-lg md:w-1/3 md:shrink-0">
    <Image
                                                      src="/article3.webp"
                                                      alt="Commercial real estate and lease documents"
                                                      width={512}
                                                      height={512}
                                                      sizes="(max-width: 768px) 100vw, 33vw"
                                                      className="object-cover w-full h-full"
                                                    />
  </div>

  <div className="space-y-3 md:w-2/3">
    <div className="eyebrow flex items-center gap-3">
      <span>Real Estate</span>
      <span aria-hidden="true" className="text-muted">•</span>
      <span className="text-muted">Oct 12, 2023</span>
    </div>
    <h3 className="text-xl font-bold leading-snug text-heading sm:text-2xl">
      Commercial Leasing: Protecting Interests in a Post-Pandemic Market
    </h3>
    <p className="line-clamp-2 leading-7 text-muted">
      Key clauses to watch in modern commercial lease agreements to ensure flexibility and long-term viability for tenants.
    </p>
    <p className="text-sm font-medium text-muted">Sarah L. Jenkins, Esq.</p>
  </div>
</article>

          </div>


          {/* SIDEBAR */}
          <aside className="space-y-6 lg:w-1/3">

            <div className="surface-card p-6 sm:p-8">

              <h3 className="mb-4 inline-block border-b border-accent pb-2 text-xl font-bold text-heading">
                The Legal Brief
              </h3>

              <p className="mb-6 text-sm leading-6 text-muted">
                Stay informed with our weekly digest of legal insights.
              </p>

              <form className="space-y-4">

                <input
                  type="email"
                  placeholder="Email Address"
                  className="form-control"
                />

                <button className="button-primary w-full">
                  Subscribe
                </button>

              </form>

              {/* AFTER SIDEBAR: Popular Posts */}
<div className="space-y-6 mt-12">
  <h3 className="border-l-4 border-accent pl-4 text-sm font-bold uppercase tracking-[0.16em] text-heading">
    Popular Posts
  </h3>
  <ul className="space-y-6">
    <li>
      <a className="block group" href="https://www.sciencedirect.com/science/article/abs/pii/S1544612316302392">
        <span className="eyebrow">1. Corporate Law</span>
        <p className="mt-1 text-sm font-semibold text-heading group-hover:text-accent">
          Shareholder Rights in Mergers &amp; Acquisitions
        </p>
      </a>
    </li>
    <li>
      <a className="block group" href="https://www.hrfabrika.com/posts/en/non-compete-clauses-in-employment-law-requirements-and-enforcement">
        <span className="eyebrow">2. Employment Law</span>
        <p className="mt-1 text-sm font-semibold text-heading group-hover:text-accent">
          Non-Compete Clauses: What You Need to Know
        </p>
      </a>
    </li>
    <li>
      <a className="block group" href="#">
        <span className="eyebrow">3. Intellectual Property</span>
        <p className="mt-1 text-sm font-semibold text-heading group-hover:text-accent">
          Protecting Digital Assets in Global Markets
        </p>
      </a>
    </li>
  </ul>
</div>

{/* Categories */}
<div className="space-y-4 mt-12">
  <h3 className="border-l-4 border-accent pl-4 text-sm font-bold uppercase tracking-[0.16em] text-heading">
    Categories
  </h3>
  <div className="flex flex-wrap gap-2">
    <a className="rounded-md border border-border px-3 py-2 text-xs font-medium text-muted transition hover:border-accent hover:text-accent" href="#">Corporate Law</a>
    <a className="rounded-md border border-border px-3 py-2 text-xs font-medium text-muted transition hover:border-accent hover:text-accent" href="#">Family Law</a>
    <a className="rounded-md border border-border px-3 py-2 text-xs font-medium text-muted transition hover:border-accent hover:text-accent" href="#">Litigation</a>
    <a className="rounded-md border border-border px-3 py-2 text-xs font-medium text-muted transition hover:border-accent hover:text-accent" href="#">Intellectual Property</a>
    <a className="rounded-md border border-border px-3 py-2 text-xs font-medium text-muted transition hover:border-accent hover:text-accent" href="#">Real Estate</a>
  </div>
</div>

            </div>
            
            
          </aside>
          

        </div>
        </div>
      </section>

      <Footer />

    </main>
  )
}