"use client";

import { motion } from "framer-motion";

type Testimonial = {
  name: string;
  text: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Rahman Ahmed",
    text: "Highly professional and strategic. My land dispute was resolved faster than expected.",
  },
  {
    name: "Nusrat Jahan",
    text: "Exceptional legal support. I felt confident throughout the entire process.",
  },
  {
    name: "Imran Hossain",
    text: "Handled my corporate case with precision. Strongly recommended.",
  },
];

const Testimonials = () => {
  return (
    <section className="section-space bg-brand-surface">
      <div className="site-container text-center">
        <p className="eyebrow mb-3">Client experiences</p>
        <h2 className="mb-10 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
          Client Testimonials
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t: Testimonial, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="surface-card h-full p-7 text-left"
            >

              <span aria-hidden="true" className="text-3xl leading-none text-brand-gold">“</span>
              <p className="mt-2 leading-7 text-slate-600">
                “{t.text}”
              </p>

              <h3 className="mt-5 border-t border-slate-100 pt-4 font-semibold text-brand-navy">
                — {t.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;