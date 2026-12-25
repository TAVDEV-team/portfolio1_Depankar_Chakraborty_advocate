"use client";

import { motion } from "framer-motion";
import { Case } from "./caseData";

type CaseCardProps = {
  caseItem: Case;
};

const CaseCard: React.FC<CaseCardProps> = ({ caseItem }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="surface-card h-full p-7 transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="eyebrow">
        {caseItem.category}
      </span>

      <h3 className="mt-3 text-xl font-bold tracking-tight text-brand-navy">
        {caseItem.title}
      </h3>

      <p className="mt-3 leading-7 text-slate-600">
        {caseItem.result}
      </p>

    </motion.div>
  );
};

export default CaseCard;