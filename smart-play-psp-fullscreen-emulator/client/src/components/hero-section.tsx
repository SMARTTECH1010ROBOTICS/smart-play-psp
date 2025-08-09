import { motion } from "framer-motion";
import { Download, Play, Circle, Square, Triangle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="pt-24 pb-16 relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-gray-200 via-sky-blue to-accent-blue bg-clip-text text-transparent animate-slide-up">
            Smart Play PSP
          </h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            The Ultimate PSP Emulation Experience
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <button className="px-8 py-4 bg-gradient-to-r from-deep-blue to-sky-blue rounded-full text-gray-200 font-semibold hover-lift hover:shadow-2xl hover:shadow-sky-blue/50">
              <Download className="w-5 h-5 mr-2 inline" />
              Load ROM
            </button>
            <button className="px-8 py-4 glass-effect rounded-full text-gray-300 font-semibold hover-lift">
              <Play className="w-5 h-5 mr-2 inline" />
              Quick Start
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Circle className="w-16 h-16 text-sky-blue opacity-20" />
      </motion.div>
      <motion.div
        className="absolute top-40 right-20"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Square className="w-12 h-12 text-accent-blue opacity-30" />
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-1/4"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Triangle className="w-8 h-8 text-gray-400 opacity-25" />
      </motion.div>
    </section>
  );
}
