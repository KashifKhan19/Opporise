import OpportunityCard from "../cards/OpportunityCard";
import { motion } from "framer-motion";

export default function OpportunityGrid({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 py-20 text-center">
        <h3 className="text-xl font-semibold text-slate-700">
          No matching opportunities
        </h3>

        <p className="mt-2 text-slate-500">
          Try a different search or filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
      {data.map((item, index) => (
        <motion.div
          key={`${item.category || item.organization}-${item.id}-${item.title}`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.24) }}
        >
          <OpportunityCard {...item} />
        </motion.div>
      ))}
    </div>
  );
}
