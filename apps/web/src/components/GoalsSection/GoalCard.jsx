import { motion } from "motion/react";

export function GoalCard({ number, label, icon, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 text-center hover:border-[#e0ff00]/50 transition-all"
    >
      <div className="text-[#e0ff00] mb-4 flex justify-center">{icon}</div>
      <div className="text-4xl md:text-5xl font-black text-[#e0ff00] mb-2">
        {number}
      </div>
      <div className="text-gray-400 font-medium">{label}</div>
    </motion.div>
  );
}
