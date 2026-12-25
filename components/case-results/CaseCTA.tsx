"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const CaseCTA = () => {
  return (
    <section className="section-space bg-navy-alt text-body">
      <div className="site-container">
        <div className="surface-card mx-auto max-w-4xl px-6 py-12 text-center sm:px-10 sm:py-16">
        
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Need Strong Legal Representation?
        </motion.h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-muted">
          Get professional legal guidance tailored to your case. Take the first step today.
        </p>

        <Link href="/Contact" className="button-primary mt-8">
          Request a consultation
        </Link>
        </div>
      </div>
    </section>
  );
};

export default CaseCTA;