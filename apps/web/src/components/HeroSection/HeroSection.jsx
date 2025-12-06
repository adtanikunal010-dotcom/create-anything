import { motion, useScroll, useTransform } from "motion/react";
import {
  Camera,
  Play,
  Instagram,
  Linkedin,
  Facebook,
  Mail,
  Mic,
  Speaker,
  Video,
} from "lucide-react";

export function HeroSection() {
  const { scrollYProgress } = useScroll();
  const cameraRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <motion.section
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#e0ff00] rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-[150px]"></div>
      </div>

      {/* Animated Equipment Background */}
      <div className="absolute inset-0 opacity-10">
        {/* Floating Cameras */}
        <motion.div
          className="absolute top-[15%] left-[10%]"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Camera size={80} className="text-[#e0ff00]" />
        </motion.div>

        <motion.div
          className="absolute top-[60%] right-[15%]"
          animate={{
            y: [0, 40, 0],
            x: [0, -25, 0],
            rotate: [0, -15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Camera size={100} className="text-purple-500" />
        </motion.div>

        {/* Floating Microphones */}
        <motion.div
          className="absolute top-[40%] left-[5%]"
          animate={{
            y: [0, -40, 0],
            rotate: [0, -20, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Mic size={70} className="text-[#e0ff00]" />
        </motion.div>

        <motion.div
          className="absolute bottom-[20%] right-[8%]"
          animate={{
            y: [0, 35, 0],
            x: [0, -15, 0],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Mic size={90} className="text-purple-500" />
        </motion.div>

        {/* Floating Speakers */}
        <motion.div
          className="absolute top-[25%] right-[20%]"
          animate={{
            y: [0, -35, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Speaker size={75} className="text-[#e0ff00]" />
        </motion.div>

        <motion.div
          className="absolute bottom-[30%] left-[12%]"
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Speaker size={85} className="text-purple-500" />
        </motion.div>

        {/* Video Icons */}
        <motion.div
          className="absolute top-[70%] left-[20%]"
          animate={{
            y: [0, -25, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Video size={65} className="text-[#e0ff00]" />
        </motion.div>

        <motion.div
          className="absolute top-[10%] right-[10%]"
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
            rotate: [0, -12, 0],
          }}
          transition={{
            duration: 9.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Video size={95} className="text-purple-500" />
        </motion.div>
      </div>

      {/* Animated Camera Icon */}
      <motion.div
        className="absolute top-1/4 right-1/4 opacity-10"
        style={{ rotate: cameraRotate }}
      >
        <Camera size={200} className="text-[#e0ff00]" />
      </motion.div>

      <div className="relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-medium">
            <Play className="text-[#e0ff00]" size={16} />
            PW Institute of Innovation, Bangalore
          </span>
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6"
        >
          <span className="text-white block mb-2">Why Choose</span>
          <span className="text-[#e0ff00]">Kunal Adtani?</span>
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Your next Content Creation President with a vision to transform
          creativity, innovation, and storytelling at PW Institute of Innovation
        </motion.p>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <a
            href="#vision"
            className="inline-block bg-[#e0ff00] text-black px-12 py-5 rounded-full text-lg font-bold hover:bg-[#c5e600] transition-all transform hover:scale-105"
          >
            Discover My Vision
          </a>
        </motion.div>

        {/* Social Media Links */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="flex items-center justify-center gap-6 mt-12"
        >
          <a
            href="https://instagram.com/kunaladtani"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-[#e0ff00] hover:text-black transition-all transform hover:scale-110"
          >
            <Instagram size={20} />
          </a>
          <a
            href="https://linkedin.com/in/kunaladtani"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-[#e0ff00] hover:text-black transition-all transform hover:scale-110"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://facebook.com/kunaladtani"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-[#e0ff00] hover:text-black transition-all transform hover:scale-110"
          >
            <Facebook size={20} />
          </a>
          <a
            href="mailto:adtanikunal010@gmail.com"
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-[#e0ff00] hover:text-black transition-all transform hover:scale-110"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-[#e0ff00] rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-[#e0ff00] rounded-full"></div>
        </div>
      </motion.div>
    </motion.section>
  );
}
