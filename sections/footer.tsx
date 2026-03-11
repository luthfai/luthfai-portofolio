import { personalInfo } from "../data/portfolioData";
import { Terminal } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800/50 pt-8 pb-12 mt-20 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 dark:text-zinc-500 font-mono text-xs transition-colors duration-300">
      
      {/* Terminal / Sequence End Indicator */}
      <div className="flex items-center gap-2">
        <Terminal className="w-4 h-4 text-zinc-400 dark:text-zinc-600 transition-colors duration-300" />
        <span className="tracking-wider uppercase text-zinc-600 dark:text-zinc-500 transition-colors duration-300">
          [EOF] Sequence terminated.
        </span>
      </div>

      {/* Copyright & Tech Stack */}
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-zinc-500 dark:text-zinc-600 transition-colors duration-300">
        <p>
          &copy; {currentYear} {personalInfo.name.split(' ')[0]}.
        </p>
        <span className="hidden md:inline text-zinc-300 dark:text-zinc-800 transition-colors duration-300">|</span>
        <p>
          Synthesized with Next.js & Tailwind
        </p>
      </div>

    </footer>
  );
}