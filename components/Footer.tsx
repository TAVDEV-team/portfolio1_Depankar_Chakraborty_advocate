export default function Footer() {
  return (
    <footer className="border-t border-border bg-navy py-12 text-body sm:py-16">
      <div className="site-container">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">

          {/* About */}
          <div>
            <h3 className="mb-4 text-xl font-bold tracking-tight">
              Advocate Depankar Chakraborty
            </h3>

            <p className="text-sm leading-relaxed text-muted">
              Providing trusted legal services across Bangladesh with over
              6 years of professional experience in civil, criminal,
              income tax and company matters.
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="mb-4 font-semibold text-accent">Practice Areas</h4>

            <ul className="space-y-2 text-sm text-muted">
              <li>Civil Law</li>
              <li>Criminal Defense</li>
              <li>Income Tax Matters</li>
              <li>Company Law</li>
            </ul>
          </div>

          {/* Chambers */}
          <div>
            <h4 className="mb-4 font-semibold text-accent">Chambers</h4>

            <p className="mb-3 text-sm leading-6 text-muted">
              <strong>Judge Court Chamber</strong><br/>
              Ajimunnessa Bhavan 5/1<br/>
              Kailash Ghosh Lane<br/>
              Room: 2003 (1st Floor)<br/>
              Kotwali, Dhaka
            </p>

            <p className="text-sm leading-6 text-muted">
              <strong>High Court Chamber</strong><br/>
              Chamber No: 8045 (7th Floor)<br/>
              Shohrawardi Building<br/>
              Supreme Court Bar Association
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold text-accent">Contact</h4>

            <p className="mb-2 text-sm text-muted">
              Mobile: 01715353165
            </p>

            <p className="text-sm text-muted">
              Email: crajib8844@gmail.com
            </p>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center text-xs text-muted md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} Advocate Depankar Chakraborty. All Rights Reserved.
          </p>
          <a
            href="https://tavdev.com/"
            target="_blank"
            rel="noopener noreferrer nofollow"
            aria-label="TAV DEV — Website development and SEO"
            className="group transition-colors hover:text-heading"
          >
            Website development &amp; SEO by{" "}
            <span className="font-semibold text-accent transition-colors group-hover:text-heading">
              TAV DEV
            </span>
          </a>
        </div>

      </div>
    </footer>
  );
}