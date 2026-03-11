"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import ThemeToggle from "./ThemeToggle"; // Make sure this path matches where you saved it

export default function EpochScroll() {
  const { scrollYProgress } = useScroll();
  const [percentage, setPercentage] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercentage(Math.round(latest * 100));
  });

  const totalBars = 20; 
  const filledCount = Math.round((percentage / 100) * totalBars);
  const emptyCount = totalBars - filledCount;

  const filledChars = "|".repeat(filledCount);
  const emptyChars = "".repeat(emptyCount);

  return (
    <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      
      {/* Visual Line Progress */}
      <motion.div 
        className="h-[1px] bg-zinc-300 dark:bg-zinc-600 origin-left transition-colors duration-300"
        style={{ scaleX: scrollYProgress }}
      />
      
      {/* Terminal Readout - Now with adaptive light/dark classes */}
      <div className="bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/50 px-6 md:px-24 py-3 flex justify-between items-center font-mono text-xs text-zinc-500 transition-colors duration-300">
        
        {/* Left Side: System Status */}
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="uppercase tracking-widest text-zinc-600 dark:text-zinc-400 hidden md:inline">
            Global_State :: Active
          </span>
          <span className="uppercase tracking-widest text-zinc-600 dark:text-zinc-400 md:hidden">
            Active
          </span>
        </div>

        {/* Right Side: Epoch Counter & Theme Toggle */}
        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:flex items-center whitespace-pre text-zinc-600 dark:text-zinc-400">
            <span>Epoch </span>
            <span className="w-[12ch] text-zinc-900 dark:text-zinc-200 font-mono tracking-widest tabular-nums">
  [{filledChars}{emptyChars}
</span>
            <span className="w-[1ch] text-right text-zinc-900 dark:text-zinc-200 font-mono tracking-widest tabular-nums">] </span>
            <span className="w-[4ch] text-right">{percentage}%</span>
          </div>
          
          {/* Vertical Divider */}
          <div className="hidden sm:block w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 mx-2" />

          {/* Theme Toggle - wrapped in pointer-events-auto so it remains clickable */}
          <div className="pointer-events-auto">
            <ThemeToggle />
          </div>
        </div>

      </div>
    </header>
  );
}