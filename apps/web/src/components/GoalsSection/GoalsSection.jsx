import { motion } from "motion/react";
import { Users, Calendar, TrendingUp, Target } from "lucide-react";
import { GoalCard } from "./GoalCard";

export function GoalsSection() {
  return (
    <section className="py-24 px-4 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Measurable <span className="text-[#e0ff00]">Goals</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GoalCard
            number="100+"
            label="Active Student Creators"
            icon={<Users size={32} />}
            delay={0.1}
          />
          <GoalCard
            number="50+"
            label="Workshops & Events"
            icon={<Calendar size={32} />}
            delay={0.2}
          />
          <GoalCard
            number="10+"
            label="Brand Partnerships"
            icon={<TrendingUp size={32} />}
            delay={0.3}
          />
          <GoalCard
            number="1M+"
            label="Collective Reach"
            icon={<Target size={32} />}
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
}
