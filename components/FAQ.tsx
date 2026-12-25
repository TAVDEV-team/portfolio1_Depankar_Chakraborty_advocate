"use client"; // ⚠ This makes it a Client Component

import { useState } from "react";

type FAQProps = {
  backgroundClass?: "bg-navy" | "bg-navy-alt";
};

export default function FAQ({ backgroundClass = "bg-navy" }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How do I book consultation?",
      answer: "You can book a consultation via the 'Request Consultation' button or by contacting us directly via phone or email."
    },
    {
      question: "What are your fees?",
      answer: "Our fees depend on the complexity of the case. We offer transparent pricing and will provide a detailed quote before proceeding."
    },
    {
      question: "Do you take pro bono cases?",
      answer: "Yes, we consider select pro bono cases based on social impact and merit. Contact us to discuss your case."
    }
  ];

  const toggleFAQ = (index: number) => {
    if (openIndex === index) setOpenIndex(null);
    else setOpenIndex(index);
  };

  return (
    <section className={`section-space ${backgroundClass} text-body`}>
      <div className="site-container">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow mb-3">Answers before you begin</p>
          <h2 className="section-title">Common Questions</h2>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="surface-card overflow-hidden">
              <button
                type="button"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-base font-semibold text-heading sm:text-lg">{faq.question}</span>
                <span aria-hidden="true" className="text-2xl font-normal text-accent">
                  {openIndex === index ? "-" : "+"}
                </span>
              </button>
              <p
                id={`faq-answer-${index}`}
                hidden={openIndex !== index}
                className="px-5 pb-5 leading-7 text-muted sm:px-6 sm:pb-6"
              >
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}