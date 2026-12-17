"use client";

import { motion, useReducedMotion } from "motion/react";
import { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0.72, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
      }
      className="h-full w-full"
    >
      {children}
    </motion.div>
  );
}
