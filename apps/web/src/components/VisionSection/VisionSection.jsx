import { motion } from "motion/react";
import { Video, Users, Zap, Award } from "lucide-react";
import { VisionCard } from "./VisionCard";

export function VisionSection() {
  return (
    <section id="vision" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            My <span className="text-[#e0ff00]">Vision</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Hi, I'm Kunal Adtani, and I'm committed to empowering every student
            to become a creator, storyteller, and innovator
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <VisionCard
            icon={<Video className="text-[#e0ff00]" size={40} />}
            title="Content Excellence"
            description="Build a thriving content creation ecosystem where every student's voice matters and creativity flourishes through cutting-edge tools and mentorship."
            delay={0.1}
          />
          <VisionCard
            icon={<Users className="text-[#e0ff00]" size={40} />}
            title="Community First"
            description="Create an inclusive community where collaboration beats competition, and every creator supports each other's growth journey."
            delay={0.2}
          />
          <VisionCard
            icon={<Zap className="text-[#e0ff00]" size={40} />}
            title="Innovation Hub"
            description="Transform PW Institute into a recognized hub for student creators, attracting opportunities, partnerships, and recognition."
            delay={0.3}
          />
          <VisionCard
            icon={<Award className="text-[#e0ff00]" size={40} />}
            title="Real Impact"
            description="Move beyond academics to build real-world portfolios, brand partnerships, and career opportunities in content creation."
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
}
