export default function Footer() {
  return (
    <footer className="bg-brand-navy py-12 text-white sm:py-16">
      <div className="site-container">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">

          {/* About */}
          <div>
            <h3 className="mb-4 text-xl font-bold tracking-tight">
              Advocate Depankar Chakraborty
            </h3>

            <p className="text-sm leading-relaxed text-slate-300">
              Providing trusted legal services across Bangladesh with over
              6 years of professional experience in civil, criminal,
              income tax and company matters.
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="mb-4 font-semibold text-amber-300">Practice Areas</h4>

            <ul className="space-y-2 text-sm text-slate-300">
              <li>Civil Law</li>
              <li>Criminal Defense</li>
              <li>Income Tax Matters</li>
              <li>Company Law</li>
            </ul>
          </div>

          {/* Chambers */}
          <div>
            <h4 className="mb-4 font-semibold text-amber-300">Chambers</h4>

            <p className="mb-3 text-sm leading-6 text-slate-300">
              <strong>Judge Court Chamber</strong><br/>
              Ajimunnessa Bhavan 5/1<br/>
              Kailash Ghosh Lane<br/>
              Room: 2003 (1st Floor)<br/>
              Kotwali, Dhaka
            </p>

            <p className="text-sm leading-6 text-slate-300">
              <strong>High Court Chamber</strong><br/>
              Chamber No: 8045 (7th Floor)<br/>
              Shohrawardi Building<br/>
              Supreme Court Bar Association
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold text-amber-300">Contact</h4>

            <p className="mb-2 text-sm text-slate-300">
              Mobile: 01715353165
            </p>

            <p className="text-sm text-slate-300">
              Email: crajib8844@gmail.com
            </p>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-xs text-slate-300 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} Advocate Depankar Chakraborty. All Rights Reserved.
          </p>
          <a
            href="https://tavdev.com/"
            target="_blank"
            rel="noopener noreferrer nofollow"
            aria-label="TAV DEV — Website development and SEO"
            className="group transition-colors hover:text-white"
          >
            Website development &amp; SEO by{" "}
            <span             className="font-semibold text-amber-300 transition-colors group-hover:text-white">
              TAV DEV
            </span>
          </a>
        </div>

      </div>
    </footer>
  );
}