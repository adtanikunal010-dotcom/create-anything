import { motion } from "motion/react";
import { AgendaItem } from "./AgendaItem";

export function AgendaSection() {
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
            My <span className="text-[#e0ff00]">Agenda</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          <AgendaItem
            number="01"
            title="Equipment & Studio Access"
            description="Establish a fully-equipped content creation studio with cameras, lighting, microphones, and editing workstations accessible 24/7 for all students."
            delay={0.1}
          />
          <AgendaItem
            number="02"
            title="Skill Development Workshops"
            description="Weekly hands-on workshops covering video editing, photography, scriptwriting, social media strategy, and AI tools for creators."
            delay={0.2}
          />
          <AgendaItem
            number="03"
            title="Creator Mentorship Program"
            description="Connect students with successful content creators and industry professionals for personalized guidance and career insights."
            delay={0.3}
          />
          <AgendaItem
            number="04"
            title="Content Collaboration Hub"
            description="Launch a platform where students can find collaborators, share resources, and work on projects together across departments."
            delay={0.4}
          />
          <AgendaItem
            number="05"
            title="Brand Partnership Pipeline"
            description="Secure partnerships with brands and companies looking to work with student creators for real projects and paid opportunities."
            delay={0.5}
          />
        </div>
      </div>
    </section>
  );
}
