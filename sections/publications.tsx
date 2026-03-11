"use client";

import { motion, Variants } from "framer-motion";
import { publications } from "../data/portfolioData";
import { ExternalLink } from "lucide-react";

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function Publications() {
  return (
    <section id="publications" className="py-24 relative w-full border-zinc-200 dark:border-zinc-800/60 transition-colors duration-300">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16 md:mb-20"
      >
        <motion.h2 variants={headerVariants} className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
          Publications.
        </motion.h2>
      </motion.div>

      <div className="flex flex-col gap-8">
        {publications.map((pub, index) => (
          <motion.a
            key={pub.id}
            href={pub.link}
            target="_blank"
            rel="noreferrer"
            custom={index}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="group flex flex-col md:flex-row md:items-center justify-between p-8 rounded-3xl bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800/60 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-[#151515] transition-all duration-500"
          >
            <div className="max-w-3xl pr-8">
              <div className="flex items-center gap-4 mb-3">
                {/* Adaptive Blue Badge */}
                <span className="text-xs font-mono bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-500/20 transition-colors duration-300">
                  {pub.conference}
                </span>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 transition-colors duration-300">
                  {pub.year}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors duration-300 leading-snug">
                {pub.title}
              </h3>
            </div>
            
            <div className="mt-6 md:mt-0 flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-800 group-hover:scale-110 transition-all duration-300">
              <ExternalLink className="w-6 h-6 text-zinc-500 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors duration-300" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}