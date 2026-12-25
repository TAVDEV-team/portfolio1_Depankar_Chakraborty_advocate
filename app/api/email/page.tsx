'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('Message sent successfully!');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch {
      setStatus('Something went wrong.');
    }
  };

  return (
    <main className="min-h-screen bg-navy px-4 py-12 text-body sm:py-20">
      <div className="surface-card mx-auto max-w-xl p-6 sm:p-10">
      <p className="eyebrow mb-3">Get in touch</p>
      <h1 className="section-title mb-8">Contact the Advocate</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <label className="space-y-2 text-sm font-semibold text-heading">
          <span>Your name</span>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="form-control"
        />
        </label>
        <label className="space-y-2 text-sm font-semibold text-heading">
          <span>Email address</span>
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          className="form-control"
        />
        </label>
        <label className="space-y-2 text-sm font-semibold text-heading">
          <span>Message</span>
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          className="form-control min-h-32"
        />
        </label>
        <button type="submit" className="button-primary">
          Send
        </button>
      </form>
      {status && <p role="status" className="mt-4 text-sm font-semibold text-accent">{status}</p>}
      </div>
    </main>
  );
}