"use client";

import { motion, Variants } from "framer-motion";
import { projects } from "../data/portfolioData";
import { ArrowUpRight } from "lucide-react";

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  }
};

const projectEntranceVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  })
};

// Ambient idle animations
const ambientArrowVariants: Variants = {
  animate: {
    x: [0, 4, 0], 
    y: [0, -4, 0],
    opacity: [0.3, 0.7, 0.3], 
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  }
};

const ambientTagVariants: Variants = {
  animate: (i: number) => ({
    opacity: [0.6, 1, 0.6], 
    transition: { duration: 4, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }
  })
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative w-full">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16 md:mb-24"
      >
        <motion.h2 variants={headerVariants} className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
          Projects.
        </motion.h2>
      </motion.div>

      <div className="flex flex-col">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            custom={index}
            variants={projectEntranceVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            // Adaptive Borders
            className="group relative flex flex-col md:flex-row gap-6 md:gap-16 items-start py-10 border-t border-zinc-200 dark:border-zinc-800/60 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors duration-500 last:border-b"
          >
            <div className="w-full md:w-1/3 shrink-0">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-4 block transition-colors duration-300">{project.year}</span>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-black dark:group-hover:text-white transition-colors duration-300 flex items-start gap-3 relative overflow-hidden">
                <span className="max-w-[85%]">{project.title}</span>
                
                {/* Idle animated arrow - Adaptive icon colors */}
                <motion.div variants={ambientArrowVariants} animate="animate" className="mt-1">
                  <ArrowUpRight className="w-6 h-6 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 group-hover:scale-125 transition-all duration-300" />
                </motion.div>
              </h3>
            </div>

            <div className="w-full md:w-2/3 flex flex-col gap-6">
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-300">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-3 mt-2">
                {project.tags.map((tag, tagIndex) => (
                  <motion.span 
                    key={tagIndex} 
                    custom={tagIndex}
                    variants={ambientTagVariants}
                    animate="animate"
                    // Adaptive Tags
                    className="text-xs font-mono bg-zinc-100 dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-300 px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800/80 group-hover:border-zinc-400 dark:group-hover:border-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 group-hover:opacity-100 transition-all duration-300"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}