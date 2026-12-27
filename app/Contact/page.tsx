'use client';
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { useState } from 'react';

const WHATSAPP_NUMBER = '8801715353165';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    subject: '',
    contactMethod: 'email',
  });
  const [status, setStatus] = useState('');

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    if (name === 'contactMethod') {
      setForm((currentForm) => ({
        ...currentForm,
        contactMethod: value === 'whatsapp' ? 'whatsapp' : 'email',
      }));
      return;
    }

    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.contactMethod === 'whatsapp') {
      const message = [
        'Hello, I would like to request a legal consultation.',
        `Name: ${form.name}`,
        `WhatsApp number: ${form.phone}`,
        `Legal matter: ${form.subject}`,
        `Case description: ${form.message}`,
      ].join('\n');
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setStatus('WhatsApp opened. Review your message and press Send to contact the lawyer.');
      return;
    }

    setStatus('Sending email...');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus('Message sent successfully!');
        setForm({
          name: '',
          email: '',
          phone: '',
          message: '',
          subject: '',
          contactMethod: 'email',
        });
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch {
      setStatus('Something went wrong. Please try again or contact us directly.');
    }
  };


  return (
    <main className="bg-navy text-body">

      <Navbar />

      {/* HERO */}
      <section className="border-b border-border bg-navy py-14 text-body sm:py-20">
        <div className="site-container text-center">

          <p className="eyebrow mb-3">Start with a conversation</p>
          <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl md:text-5xl">
            Contact Our Legal Experts
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-muted">
            Providing authoritative legal counsel for Bangladesh
            Judge Court and High Court jurisdictions.
          </p>

        </div>
      </section>


      {/* MAIN GRID */}
      <section className="section-space bg-navy-alt">
        <div className="site-container grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

        {/* LEFT SIDE */}
        <aside className="space-y-8">

          {/* Chamber Locations */}
          <div className="surface-card p-6">

            <h2 className="mb-6 text-xl font-bold text-heading">
              Chamber Locations
            </h2>

            <div className="space-y-6">

              <div className="border-l border-border pl-4">
                <h3 className="font-bold text-heading">
                  Bangladesh High Court
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted">
                  Chamber No: 8045, Shohrawardi Building <br />
                  Supreme Court Bar Association, Dhaka
                </p>
              </div>


              <div className="border-l border-border pl-4">
                <h3 className="font-bold text-heading">
                  Bangladesh Judge Court
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted">
                  Ajimunnessa Bhavan 5/1 <br />
                  Kailash Ghosh Lane <br />
                  Kotwali, Dhaka-1100
                </p>
              </div>

            </div>

          </div>


          {/* Business Hours */}
          <div className="surface-card p-6">

            <h2 className="mb-4 text-xl font-bold text-heading">
              Business Hours
            </h2>

            <ul className="space-y-3 text-sm text-muted">

              <li className="flex justify-between">
                <span>Sat - Wednesday</span>
                <span className="font-semibold">09:00 AM - 08:00 PM</span>
              </li>

              <li className="flex justify-between">
                <span>Thursday</span>
                <span className="font-semibold">09:00 AM - 04:00 PM</span>
              </li>

              <li className="flex justify-between gap-4 text-muted">
                <span>Friday</span>
                <span className="italic font-semibold">
                  Closed (Emergency Only)
                </span>
              </li>

            </ul>

          </div>


          {/* Direct Contact */}
          <div className="surface-card p-6">

            <h2 className="mb-6 text-xl font-bold text-heading">
              Direct Contact
            </h2>

            <div className="space-y-4">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Phone
                </p>

                <a className="text-sm font-medium text-accent hover:underline" href="tel:01715353165">
                  01715353165
                </a>
              </div>


              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Email
                </p>

                <a className="text-sm font-medium text-accent hover:underline" href="mailto:crajib8844@gmail.com">
                  crajib8844@gmail.com
                </a>
              </div>

            </div>

          </div>

        </aside>


        {/* RIGHT SIDE FORM */}
        <div className="surface-card overflow-hidden lg:col-span-2">

          <div className="border-b border-border bg-navy p-6 sm:p-8">

            <h2 className="text-2xl font-bold tracking-tight text-heading">
              Request a Consultation
            </h2>

            <p className="mt-2 leading-7 text-muted">
              Choose email to send your request to our inbox, or WhatsApp to open a chat with the lawyer.
            </p>

          </div>


          <form className="space-y-6 p-6 sm:p-8" onSubmit={handleSubmit}>

            <div>
              <label htmlFor="contact-method" className="mb-2 block text-sm font-semibold text-heading">
                Preferred contact method
              </label>
              <select
                id="contact-method"
                className="form-control"
                name="contactMethod"
                value={form.contactMethod}
                onChange={handleChange}
              >
                <option value="email">Email</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-heading">
                  Full Name
                </label>

                <input
                    id="contact-name"
                    className="form-control"
                    placeholder="Your name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
              </div>


              <div>
                <label htmlFor="contact-address" className="mb-2 block text-sm font-semibold text-heading">
                  {form.contactMethod === 'email' ? 'Your email address' : 'Your WhatsApp number'}
                </label>
                <input
                  id="contact-address"
                  type={form.contactMethod === 'email' ? 'email' : 'tel'}
                  className="form-control"
                  placeholder={form.contactMethod === 'email' ? 'name@mail.com' : 'Your phone number'}
                  name={form.contactMethod === 'email' ? 'email' : 'phone'}
                  value={form.contactMethod === 'email' ? form.email : form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>


            <div>

      <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-heading">
        Legal Matter Type
      </label>

      <select
        id="contact-subject"
        className="form-control"
        name="subject"
        value={form.subject}
        onChange={handleChange}
        required
         >
        <option value="">Select Case Type</option>
        <option value="Civil">Civil</option>
        <option value="Criminal">Criminal</option>
        <option value="Income Tax">Income Tax</option>
        <option value="Company Matters">Company Matters</option>
      </select>

            </div>


            <div>

              <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-heading">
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
              {form.contactMethod === 'email' ? 'Send Email Request' : 'Continue to WhatsApp'}
            </button>

          </form>
        {status && <p role="status" className="px-8 pb-6 text-sm font-semibold text-accent">{status}</p>}
        </div>

        </div>
      </section>


      {/* MAP */}
      <section className="section-space bg-navy">

        <div className="site-container text-center">

          <p className="eyebrow mb-3">Find our chamber</p>
          <h2 className="section-title mb-6">
            Judge Court Chamber Location
          </h2>

          <div className="surface-card h-[300px] overflow-hidden sm:h-[400px]">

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