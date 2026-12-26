"use client";

import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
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
    <section className="section-space bg-navy-alt text-body">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT SIDE - CONTACT INFO */}
<div className="space-y-8">

  <div>
  <p className="eyebrow mb-3">We are here to help</p>
  <h2 className="section-title">
    Get in Touch
  </h2>
  </div>

  <p className="max-w-xl leading-7 text-muted">
    What would you like to share with us? If you&apos;d like to contact us with
    questions or suggestions, we would love to hear from you. If you have
    a comment about this website, you can also send us your feedback.
  </p>

  <div className="space-y-6 text-muted">

    {/* Judge Court */}
    <div className="flex gap-4">
      <FaMapMarkerAlt aria-hidden="true" className="mt-1 text-xl text-accent" />
      <div>
        <h4 className="mb-2 inline-block border-b border-border pb-1 font-semibold text-heading">
          Judge Court Chamber :
        </h4>
        <p>
          Ajimunnessa Bhavan 5/1, Kailash Ghosh Lane <br />
          Room: 2003 (1st Floor) <br />
          Kotwali, Dhaka-1100
        </p>
      </div>
    </div>

    {/* High Court */}
    <div className="flex gap-4">
      <FaMapMarkerAlt aria-hidden="true" className="mt-1 text-xl text-accent" />
      <div>
        <h4 className="mb-2 inline-block border-b border-border pb-1 font-semibold text-heading">
          High Court Chamber :
        </h4>
        <p>
          Chamber No: 8045 (7th Floor) <br />
          Shohrawardi Building <br />
          Supreme Court Bar Association
        </p>
      </div>
    </div>

    {/* Contact Info */}
    <div className="space-y-2">

      <div className="flex items-center gap-3">
        <FaPhoneAlt aria-hidden="true" className="text-accent" />
        <p><strong>Mobile:</strong> 01715353165</p>
      </div>

      <div className="flex items-center gap-3">
        <FaEnvelope aria-hidden="true" className="text-accent" />
        <p><strong>Email:</strong> crajib8844@gmail.com</p>
      </div>

    </div>

  </div>

</div>

          {/* RIGHT SIDE - FORM */}
          <div className="surface-card p-6 sm:p-8">

            <h2 className="mb-8 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Send us a Message
            </h2>

            <form className="space-y-6" onSubmit={handleSubmit}>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label htmlFor="home-name" className="mb-2 block text-sm font-semibold text-heading">
                  Full Name
                </label>

                <input id="home-name"
                    className="form-control"
                    placeholder="Your name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                  />
              </div>


              <div>
                <label htmlFor="home-email" className="mb-2 block text-sm font-semibold text-heading">
                  Email
                </label>

              <input id="home-email"
                type="email"
                required
                className="form-control"
                placeholder="name@mail.com"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
              </div>

            </div>


            <div>

      <label htmlFor="home-subject" className="mb-2 block text-sm font-semibold text-heading">
        Legal Matter Type
      </label>

      <select id="home-subject"
        name="subject"
        value={form.subject}
        onChange={handleChange}
        className="form-control"
      >
        <option value="">Select Case Type</option>
        <option value="Civil">Civil</option>
        <option value="Criminal">Criminal</option>
        <option value="Income Tax">Income Tax</option>
        <option value="Company Matters">Company Matters</option>
      </select>

            </div>


            <div>

              <label htmlFor="home-message" className="mb-2 block text-sm font-semibold text-heading">
                Case Description
              </label>

              <textarea id="home-message"
              rows={5}
              className="form-control"
              placeholder="Briefly describe your case..."
              name="message"
              value={form.message}
              onChange={handleChange}
              required
            />

            </div>


            <button type="submit" className="button-primary w-full sm:w-auto">
              Submit Request
            </button>

          </form>
        {status && <p role="status" className="mt-4 text-sm font-semibold text-accent">{status}</p>}

          </div>

        </div>

      </div>
    </section>
  );
}