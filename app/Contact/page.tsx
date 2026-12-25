'use client';
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '',subject:'' });
  const [status, setStatus] = useState('');

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Check form data in console first
  console.log('Submitting form:', form);

  setStatus('Sending...');

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    console.log('Response from API:', data);

    if (res.ok) {
      setStatus('Message sent successfully!');
      setForm({ name: '', email: '',subject:'', message: '' });
    } else {
      setStatus(`Error: ${data.error}`);
    }
  } catch (err) {
    console.log('Fetch error:', err);
    setStatus('Something went wrong.');
  }
};


  return (
    <main>

      <Navbar />

      {/* HERO */}
      <section className="bg-brand-surface py-14 text-brand-ink sm:py-20">
        <div className="site-container text-center">

          <p className="eyebrow mb-3">Start with a conversation</p>
          <h1 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl md:text-5xl">
            Contact Our Legal Experts
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-slate-600">
            Providing authoritative legal counsel for Bangladesh
            Judge Court and High Court jurisdictions.
          </p>

        </div>
      </section>


      {/* MAIN GRID */}
      <section className="section-space bg-brand-surface">
        <div className="site-container grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

        {/* LEFT SIDE */}
        <aside className="space-y-8">

          {/* Chamber Locations */}
          <div className="surface-card p-6">

            <h2 className="mb-6 text-xl font-bold text-brand-navy">
              Chamber Locations
            </h2>

            <div className="space-y-6">

              <div className="border-l-2 border-brand-gold pl-4">
                <h3 className="font-bold text-brand-ink">
                  Bangladesh High Court
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Chamber No: 8045, Shohrawardi Building <br />
                  Supreme Court Bar Association, Dhaka
                </p>
              </div>


              <div className="border-l-2 border-brand-gold pl-4">
                <h3 className="font-bold text-brand-ink">
                  Bangladesh Judge Court
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Ajimunnessa Bhavan 5/1 <br />
                  Kailash Ghosh Lane <br />
                  Kotwali, Dhaka-1100
                </p>
              </div>

            </div>

          </div>


          {/* Business Hours */}
          <div className="surface-card bg-white p-6">

            <h2 className="mb-4 text-xl font-bold text-brand-navy">
              Business Hours
            </h2>

            <ul className="space-y-3 text-sm text-slate-700">

              <li className="flex justify-between">
                <span>Sat - Wednesday</span>
                <span className="font-semibold">09:00 AM - 08:00 PM</span>
              </li>

              <li className="flex justify-between">
                <span>Thursday</span>
                <span className="font-semibold">09:00 AM - 04:00 PM</span>
              </li>

              <li className="flex justify-between gap-4 text-slate-500">
                <span>Friday</span>
                <span className="italic font-semibold">
                  Closed (Emergency Only)
                </span>
              </li>

            </ul>

          </div>


          {/* Direct Contact */}
          <div className="surface-card p-6">

            <h2 className="mb-6 text-xl font-bold text-brand-navy">
              Direct Contact
            </h2>

            <div className="space-y-4">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Phone
                </p>

                <a className="text-sm font-medium text-brand-navy hover:underline" href="tel:01715353165">
                  01715353165
                </a>
              </div>


              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </p>

                <a className="text-sm font-medium text-brand-navy hover:underline" href="mailto:crajib8844@gmail.com">
                  crajib8844@gmail.com
                </a>
              </div>

            </div>

          </div>

        </aside>


        {/* RIGHT SIDE FORM */}
        <div className="surface-card overflow-hidden lg:col-span-2">

          <div className="border-b border-slate-200 bg-white p-6 sm:p-8">

            <h2 className="text-2xl font-bold tracking-tight text-brand-navy">
              Request a Consultation
            </h2>

            <p className="mt-2 leading-7 text-slate-600">
              Briefly describe your case and we will contact you shortly.
            </p>

          </div>


          <form className="space-y-6 p-6 sm:p-8" onSubmit={handleSubmit}>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>

                <input
                    id="contact-name"
                    className="form-control"
                    placeholder="Your name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                  />
              </div>


              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-slate-700">
                  Email
                </label>

              <input
                id="contact-email"
                type="email"
                className="form-control"
                placeholder="name@mail.com"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
              </div>

            </div>


            <div>

      <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-slate-700">
        Legal Matter Type
      </label>

      <select
        id="contact-subject"
        className="form-control"
        name="subject"
        value={form.subject}
        onChange={handleChange}
         >
        <option value="">Select Case Type</option>
        <option value="Civil">Civil</option>
        <option value="Criminal">Criminal</option>
        <option value="Income Tax">Income Tax</option>
        <option value="Company Matters">Company Matters</option>
      </select>

            </div>


            <div>

              <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-slate-700">
                Case Description
              </label>

              <textarea
              rows={5}
              id="contact-message"
              className="form-control"
              placeholder="Briefly describe your case..."
              name="message"
              value={form.message}
              onChange={handleChange}
              required
            />

            </div>


            <button type="submit" className="button-primary">
              Submit Request
            </button>

          </form>
        {status && <p role="status" className="px-8 pb-6 text-sm font-semibold text-brand-navy">{status}</p>}
        </div>

        </div>
      </section>


      {/* MAP */}
      <section className="section-space bg-white">

        <div className="site-container text-center">

          <p className="eyebrow mb-3">Find our chamber</p>
          <h2 className="section-title mb-6">
            Judge Court Chamber Location
          </h2>

          <div className="surface-card h-[300px] overflow-hidden shadow-lg sm:h-[400px]">

            <iframe
              src="https://www.google.com/maps?q=Ajimunnessa+Bhavan+5/1+Kailash+Ghosh+Lane+Dhaka&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              title="Map showing the Judge Court Chamber in Dhaka"
            />

          </div>

        </div>

      </section>


      <Footer />

    </main>
  )
}