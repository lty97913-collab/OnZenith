"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

const logos = Array.from({ length: 9 }, (_, index) => `/brand/avatar-variants/avatar-${String(index + 1).padStart(2, "0")}.png`);

export function LogoVariantCycle() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % logos.length), 1700);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="logo-cycle" aria-label={`ONZENITH 官方头像标志，第 ${index + 1} 款，共 9 款`}>
      <span className="logo-cycle-count">0{index + 1} / 09</span>
      <AnimatePresence mode="wait">
        <motion.div
          className="logo-cycle-frame"
          key={logos[index]}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.84, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 1.08, rotate: 4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image src={logos[index]} alt="" fill sizes="(max-width: 900px) 100vw, 52vw" />
        </motion.div>
      </AnimatePresence>
      <div className="logo-cycle-dots" aria-hidden="true">
        {logos.map((logo, dot) => <span className={dot === index ? "active" : ""} key={logo} />)}
      </div>
    </div>
  );
}
