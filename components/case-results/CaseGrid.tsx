"use client";

import { motion } from "framer-motion";
import { cases, Case } from "./caseData";
import CaseCard from "./CaseCard";

const CaseGrid: React.FC = () => {
  return (
    <section className="section-space bg-navy-alt text-body">
      <div className="site-container">
        
        {/* Heading */}
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow mb-3">Selected matters</p>
          <h2 className="section-title">
            Representative Case Results
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            A selection of recent legal outcomes demonstrating successful advocacy across civil,
            criminal, and corporate matters.
          </p>
        </div>

        {/* Animated Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {cases.map((caseItem: Case) => (
            <CaseCard key={caseItem.slug} caseItem={caseItem} />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default CaseGrid;