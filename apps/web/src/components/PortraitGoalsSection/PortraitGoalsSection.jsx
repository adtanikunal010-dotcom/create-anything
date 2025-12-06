import { motion } from "motion/react";
import { Users, Calendar, TrendingUp, Target } from "lucide-react";
import { EmergingGoalCard } from "./EmergingGoalCard";

export function PortraitGoalsSection() {
  return (
    <section className="relative py-32 px-4 overflow-hidden bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Meet Your Next <span className="text-[#e0ff00]">President</span>
          </h2>
        </motion.div>

        <div className="relative flex items-center justify-center min-h-[1000px] md:min-h-[900px]">
          {/* Portrait Image - Fixed in center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative z-20 w-[280px] md:w-[380px] lg:w-[450px]"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e0ff00] to-purple-600 rounded-3xl blur-3xl opacity-30"></div>
              <img
                src="https://ucarecdn.com/7b9bbada-6685-480b-8afc-6f87bed25d88/-/format/auto/"
                alt="Kunal Adtani"
                className="relative rounded-3xl border-4 border-[#e0ff00]/30 shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Emerging Goal Cards */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Top Left Goal */}
            <motion.div
              initial={{ opacity: 0, x: 0, y: 0 }}
              whileInView={{ opacity: 1, x: -320, y: -280 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true, margin: "-200px" }}
              className="absolute hidden md:block"
            >
              <EmergingGoalCard
                icon={<Users className="text-[#e0ff00]" size={28} />}
                number="100+"
                label="Active Creators"
              />
            </motion.div>

            {/* Top Right Goal */}
            <motion.div
              initial={{ opacity: 0, x: 0, y: 0 }}
              whileInView={{ opacity: 1, x: 320, y: -280 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              viewport={{ once: true, margin: "-200px" }}
              className="absolute hidden md:block"
            >
              <EmergingGoalCard
                icon={<Calendar className="text-[#e0ff00]" size={28} />}
                number="50+"
                label="Workshops"
              />
            </motion.div>

            {/* Bottom Left Goal */}
            <motion.div
              initial={{ opacity: 0, x: 0, y: 0 }}
              whileInView={{ opacity: 1, x: -320, y: 280 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              viewport={{ once: true, margin: "-200px" }}
              className="absolute hidden md:block"
            >
              <EmergingGoalCard
                icon={<TrendingUp className="text-[#e0ff00]" size={28} />}
                number="10+"
                label="Partnerships"
              />
            </motion.div>

            {/* Bottom Right Goal */}
            <motion.div
              initial={{ opacity: 0, x: 0, y: 0 }}
              whileInView={{ opacity: 1, x: 320, y: 280 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              viewport={{ once: true, margin: "-200px" }}
              className="absolute hidden md:block"
            >
              <EmergingGoalCard
                icon={<Target className="text-[#e0ff00]" size={28} />}
                number="1M+"
                label="Total Reach"
              />
            </motion.div>

            {/* Mobile version - stacked below */}
            <div className="md:hidden absolute top-full mt-12 w-full px-4">
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <EmergingGoalCard
                    icon={<Users className="text-[#e0ff00]" size={24} />}
                    number="100+"
                    label="Active Creators"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <EmergingGoalCard
                    icon={<Calendar className="text-[#e0ff00]" size={24} />}
                    number="50+"
                    label="Workshops"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <EmergingGoalCard
                    icon={<TrendingUp className="text-[#e0ff00]" size={24} />}
                    number="10+"
                    label="Partnerships"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <EmergingGoalCard
                    icon={<Target className="text-[#e0ff00]" size={24} />}
                    number="1M+"
                    label="Total Reach"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
