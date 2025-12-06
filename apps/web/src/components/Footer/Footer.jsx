import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-gray-400 text-lg"
        >
          Together, let's make PW Institute of Innovation the{" "}
          <span className="text-[#e0ff00] font-bold">creative powerhouse</span>{" "}
          it deserves to be.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-500 mt-4"
        >
          Vote for innovation. Vote for creativity. Vote for our collective
          future.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-[#e0ff00] font-bold mt-6 text-xl"
        >
          - Kunal Adtani
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-gray-500 mt-2"
        >
          Content Creation President Candidate
        </motion.p>
      </div>
    </footer>
  );
}
