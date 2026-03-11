"use client";

import { useEffect } from "react";
import { motion, useScroll, useTransform, Variants, useAnimation } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import { Github, Linkedin, Mail } from "lucide-react";

// --- Animation Variants ---

// 1. Typing Effect Variants for the Role
const typingContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05, // Speed of typing
      delayChildren: 0.2,
    },
  },
};

const letterVariants: Variants = {
  hidden: { 
    opacity: 0, 
    display: "none" 
  },
  visible: { 
    opacity: 1, 
    display: "inline" 
  },
};

// 3. Weight Calculation Variants
const weightVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(4px)" },
  
  // Phase 1: The Intro (Finding the weights)
  visible: (i: number) => {
    const flickerPatterns = [
      [0, 0.2, 0.9, 0.1, 1],
      [0, 0.8, 0.2, 0.6, 1],
      [0, 0.3, 1.0, 0.4, 1],
      [0, 0.1, 0.5, 0.8, 1]
    ];
    return {
      opacity: flickerPatterns[i % 4],
      filter: ["blur(4px)", "blur(2px)", "blur(4px)", "blur(1px)", "blur(0px)"],
      transition: {
        duration: 1.2,
        times: [0, 0.2, 0.5, 0.8, 1], 
        ease: "easeInOut",
        delay: 1.5 + (i * 0.03), // Staggered start after role finishes
      },
    };
  },

  // Phase 2: The Loop (Ambient weight shifting)
  compute: (i: number) => {
    const patterns = [
      [1, 0.8, 0.6, 0.9, 1, 0.7, 1], 
      [1, 0.6, 0.9, 1, 0.8, 1, 0.9], 
      [0.9, 1, 0.7, 0.8, 1, 0.6, 1], 
    ];
    return {
      opacity: patterns[i % 3],
      transition: {
        duration: 3, 
        repeat: Infinity, 
        ease: "linear", 
        delay: i * 0.1, // Desync the loop so they don't pulse together
      },
    };
  },
};

// 4. LLM Generation Variants for the Bio
const llmContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04, 
      delayChildren: 2.8, 
    },
  },
};

const llmToken: Variants = {
  hidden: { opacity: 0, filter: "blur(4px)" },
  visible: { 
    opacity: 1, 
    filter: "blur(0px)",
    transition: { duration: 0.15, ease: "easeOut" } 
  },
};

const iconsVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: "easeOut" },
  },
};

export default function Hero() {
  const shortSummary = personalInfo.summary.split('.').slice(0, 2).join('.') + '.';
  const firstName = personalInfo.name.split(' ')[0];
  
  const bioText = `I'm ${firstName}. ${shortSummary}`;
  const bioTokens = bioText.split(" ");
  
  const roleLetters = Array.from(personalInfo.role);
  const nameCharacters = Array.from("Aido (艾多) Luthfi Al Hakim");

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, 100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
    // --- NEW: Animation Controller ---
  const nameControls = useAnimation();

  useEffect(() => {
    const sequenceAnimations = async () => {
      // 1. Await the intro sequence. This pauses execution until EVERY letter finishes 'visible'
      await nameControls.start("visible");
      // 2. Once the intro is completely done, trigger the infinite 'compute' loop
      nameControls.start("compute");
    };
    
    sequenceAnimations();
  }, [nameControls]);
  return (
    <section id="hero" className="min-h-[85vh] flex flex-col justify-center pt-20 relative">
      
      {/* Subtle "Embedding Space" Background Glow - Now adapts to light/dark */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[40rem] h-[40rem] bg-zinc-200/50 dark:bg-zinc-800/20 rounded-full blur-[120px] pointer-events-none transition-colors duration-700" />

      <motion.div style={{ y, opacity }} className="max-w-4xl relative z-10">
        
        {/* Typing Animation for the Role */}
        <motion.div
          variants={typingContainer}
          initial="hidden"
          animate="visible"
          className="text-zinc-500 dark:text-zinc-400 font-mono text-sm tracking-widest mb-8 flex items-center overflow-hidden transition-colors duration-300"
        >
          {roleLetters.map((char, index) => (
            <motion.span key={index} variants={letterVariants}>
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
          {/* Blinking Cursor */}
          <motion.span 
            animate={{ opacity: [1, 0] }} 
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            className="inline-block w-[2px] h-4 bg-zinc-800 dark:bg-zinc-500 ml-1 transition-colors duration-300"
          />
        </motion.div>

        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-100 flex flex-wrap transition-colors duration-300">
            {nameCharacters.map((char, index) => (
              <motion.span 
                key={index} 
                custom={index}
                variants={weightVariants}
                initial="hidden"
                // --- NEW: Bind the animation to our custom controller ---
                animate={nameControls}
                className={char === "艾" || char === "多" ? "text-zinc-400 dark:text-zinc-500" : ""}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h1>
        </div>
        
        <motion.div
          variants={llmContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Bio Paragraph Color Update */}
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-12 max-w-2xl font-light transition-colors duration-300">
            {bioTokens.map((token, index) => (
              <motion.span 
                key={index} 
                variants={llmToken}
                // Adaptive highlight for your name
                className={token.includes(firstName) ? "text-zinc-900 dark:text-zinc-200 font-medium" : ""}
              >
                {token}{" "}
              </motion.span>
            ))}
          </p>

          {/* Social Icons Color Update */}
          <motion.div variants={iconsVariants} className="flex items-center gap-8">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all duration-300 hover:scale-105">
              <Github className="w-5 h-5" strokeWidth={1.5} />
              <span className="sr-only">GitHub</span>
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all duration-300 hover:scale-105">
              <Linkedin className="w-5 h-5" strokeWidth={1.5} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href={`mailto:${personalInfo.email}`} className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all duration-300 hover:scale-105">
              <Mail className="w-5 h-5" strokeWidth={1.5} />
              <span className="sr-only">Email</span>
            </a>
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}