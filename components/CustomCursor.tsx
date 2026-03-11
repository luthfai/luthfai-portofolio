"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // 1. Track mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // 2. Add spring physics for that smooth, robotic camera-tracking feel
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only run on desktop devices
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Trigger the "Lock On" state if hovering over links, buttons, or custom tagged elements
      if (target.closest("a, button, [data-bounding-box]")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
      style={{
        x: cursorX,
        y: cursorY,
        // Center the cursor exactly on the mouse coordinates
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      {/* The Bounding Box */}
      <motion.div
        animate={{
          scale: isHovering ? 1.8 : 1,
          borderColor: isHovering ? "rgba(245, 158, 11, 0.8)" : "rgba(161, 161, 170, 0.4)", // Amber vs Zinc
          backgroundColor: isHovering ? "rgba(245, 158, 11, 0.05)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        // Creating the "viewfinder" look with a thin border and rounded corners
        className="w-6 h-6 border rounded-[3px] relative flex items-center justify-center"
      >
        {/* Center Crosshair Dot */}
        <motion.div
          animate={{
            opacity: isHovering ? 0 : 1, // Fade out the center dot when locked on
            scale: isHovering ? 0 : 1,
          }}
          className="w-1 h-1 bg-zinc-400 rounded-full"
        />

        {/* Optional: Add "Target Acquired" corner indicators when hovering */}
        <motion.div 
          animate={{ opacity: isHovering ? 1 : 0 }}
          className="absolute -top-1 -right-4 text-[8px] font-mono text-amber-500 tracking-tighter"
        >
          {isHovering && "obj_id: 1"}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}