"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealTitleProps = {
  children: ReactNode;
  delay?: number;
};

export function RevealTitle({ children, delay = 0 }: RevealTitleProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      className="reveal-title"
      initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(7px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.35 }}
      transition={{ duration: reduceMotion ? 0 : 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}
