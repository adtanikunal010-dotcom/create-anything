import { motion } from "motion/react";

export function TimelineCard({ month, title, items, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="relative"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${color} rounded-2xl opacity-10 blur-xl`}
      ></div>
      <div className="relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 h-full">
        <div
          className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${color} text-black font-bold text-sm mb-4`}
        >
          {month}
        </div>
        <h3 className="text-2xl font-bold mb-6">{title}</h3>
        <ul className="space-y-3">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <div
                className={`w-2 h-2 rounded-full bg-gradient-to-r ${color} mt-2 flex-shrink-0`}
              ></div>
              <span className="text-gray-300">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
