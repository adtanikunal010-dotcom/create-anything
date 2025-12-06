import { motion } from "motion/react";

export function AgendaItem({ number, title, description, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="flex gap-6 bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-[#e0ff00]/50 transition-all group"
    >
      <div className="text-5xl font-black text-[#e0ff00] opacity-50 group-hover:opacity-100 transition-opacity">
        {number}
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
