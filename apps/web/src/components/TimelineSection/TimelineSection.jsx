import { motion } from "motion/react";
import { TimelineCard } from "./TimelineCard";

export function TimelineSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-[#e0ff00]">6-Month</span> Action Plan
          </h2>
          <p className="text-xl text-gray-400">
            Concrete steps to transform our creative community
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <TimelineCard
            month="Month 1-2"
            title="Foundation"
            items={[
              "Launch content creator survey",
              "Set up basic studio space",
              "Form content creation committee",
              "Host kickoff creator meetup",
            ]}
            color="from-[#e0ff00] to-yellow-500"
            delay={0.1}
          />
          <TimelineCard
            month="Month 3-4"
            title="Growth"
            items={[
              "Weekly workshop series begins",
              "Mentorship program launches",
              "First brand partnership secured",
              "Student showcase event",
            ]}
            color="from-purple-500 to-pink-500"
            delay={0.2}
          />
          <TimelineCard
            month="Month 5-6"
            title="Scale"
            items={[
              "Full studio equipment installed",
              "Collaboration platform live",
              "Monthly creator awards",
              "PW Creator Fest planning",
            ]}
            color="from-blue-500 to-cyan-500"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}
