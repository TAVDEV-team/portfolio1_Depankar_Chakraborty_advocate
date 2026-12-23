"use client";

import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  const [category, setCategory] = useState("");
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
    <section className="py-14 sm:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4">

        <div className="grid md:grid-cols-2 gap-16">

          {/* LEFT SIDE - CONTACT INFO */}
<div className="space-y-8">

  <h2 className="text-3xl font-bold text-black">
    Get in Touch
  </h2>

  <p className="text-gray-600 leading-relaxed">
    What would you like to share with us? If you&apos;d like to contact us with
    questions or suggestions, we would love to hear from you. If you have
    a comment about this website, you can also send us your feedback.
  </p>

  <div className="space-y-6 text-gray-700">

    {/* Judge Court */}
    <div className="flex gap-4">
      <FaMapMarkerAlt className="text-blue-800 text-xl mt-1" />
      <div>
        <h4 className="font-semibold text-black border-b-2 border-blue-700 inline-block pb-1">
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
      <FaMapMarkerAlt className="text-blue-800 text-xl mt-1" />
      <div>
        <h4 className="font-semibold text-black border-b-2 border-blue-700 inline-block pb-1">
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
        <FaPhoneAlt className="text-blue-800" />
        <p><strong>Mobile:</strong> 01715353165</p>
      </div>

      <div className="flex items-center gap-3">
        <FaEnvelope className="text-blue-800" />
        <p><strong>Email:</strong> crajib8844@gmail.com</p>
      </div>

    </div>

  </div>

</div>

          {/* RIGHT SIDE - FORM */}
          <div>

            <h2 className="text-3xl font-bold mb-8 text-black">
              Send us a Message
            </h2>

            <form className="p-6 space-y-6" onSubmit={handleSubmit}>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-500">
                  Full Name
                </label>

                <input
                    className="w-full border rounded-md p-3 text-gray-500"
                    placeholder="Your name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                  />
              </div>


              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-600">
                  Email
                </label>

              <input
                className="w-full border rounded-md p-3 text-gray-500"
                placeholder="name@mail.com"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
              </div>

            </div>


            <div>

      <label className="block text-sm font-semibold mb-1 text-gray-600">
        Legal Matter Type
      </label>

      <select
        name="subject"
        value={form.subject}
        onChange={handleChange}
        className="w-full border rounded-md p-3 text-gray-500"
      >
        <option value="">Select Case Type</option>
        <option value="Civil">Civil</option>
        <option value="Criminal">Criminal</option>
        <option value="Income Tax">Income Tax</option>
        <option value="Company Matters">Company Matters</option>
      </select>

            </div>


            <div>

              <label className="block text-sm font-semibold mb-1 text-gray-600">
                Case Description
              </label>

              <textarea
              rows={5}
              className="w-full border rounded-md p-3 text-gray-500"
              placeholder="Briefly describe your case..."
              name="message"
              value={form.message}
              onChange={handleChange}
              required
            />

            </div>


            <button type="submit" className="bg-blue-900 text-white px-10 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
              Submit Request
            </button>

          </form>
        {status && <p className="mt-4 text-yellow-700 font-bold  px-8">{status}</p>}

          </div>

        </div>

      </div>
    </section>
  );
}