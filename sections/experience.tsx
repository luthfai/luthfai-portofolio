"use client";

import { motion, Variants } from "framer-motion";
import { experience } from "../data/portfolioData";

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  }
};

const cardEntranceVariants: Variants = {
  hidden: { opacity: 0, x: 100, filter: "blur(4px)" },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      delay: i * 0.3,
      duration: 2.5,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

// NEW: Infinite floating animation
const floatVariants: Variants = {
  animate: (i: number) => ({
    y: [0, -10, 0], // Floats up 10px and back down
    transition: {
      duration: 4, // Slow, 4-second loop
      repeat: Infinity,
      ease: "easeInOut",
      delay: i * 0.8, // Desyncs the floating so they don't move together
    },
  }),
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mb-12 md:mb-20"
      >
        <motion.h2 variants={headerVariants} className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
          The Journey.
        </motion.h2>
        <motion.p variants={headerVariants} className="mt-4 text-zinc-500 dark:text-zinc-400 font-mono text-sm uppercase tracking-widest transition-colors duration-300">
          Scroll horizontally to explore
        </motion.p>
      </motion.div>

      <div className="flex gap-6 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-[100vw] relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] px-6 md:px-24">
        {experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            custom={index}
            variants={cardEntranceVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="relative flex-none w-[85vw] sm:w-[400px] md:w-[500px] snap-start group"
          >
            {/* We apply the continuous float to this inner wrapper */}
            <motion.div 
              custom={index}
              variants={floatVariants}
              animate="animate"
              // Adaptive Background and Borders
              className="bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800/60 rounded-3xl p-8 md:p-10 h-full hover:bg-zinc-50 dark:hover:bg-[#151515] hover:border-zinc-300 dark:hover:border-zinc-700/80 transition-colors duration-300"
            >
              <div className="flex justify-between items-start mb-8">
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider transition-colors duration-300">{exp.period}</span>
                {/* Adaptive Badge */}
                <span className="text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700/50 transition-colors duration-300">
                  {exp.type}
                </span>
              </div>
              
              <h3 className="text-xl md:text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
                {exp.role}
              </h3>
              <p className="text-md text-zinc-600 dark:text-zinc-400 mb-8 font-medium transition-colors duration-300">{exp.company}</p>
              
              <ul className="space-y-4 mt-auto">
                {exp.highlights.map((highlight, idx) => (
                  <li key={idx} className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex items-start gap-4 transition-colors duration-300">
                    <span className="text-zinc-400 dark:text-zinc-600 mt-0.5 text-xs transition-colors duration-300">▹</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
        <div className="flex-none w-[10vw] sm:w-[10px]"></div>
      </div>
    </section>
  );
}