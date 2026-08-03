"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type TiltedSurfaceProps = {
  children: ReactNode;
  className?: string;
  amplitude?: number;
  scale?: number;
};

const spring = { damping: 28, stiffness: 130, mass: 1.4 };

export function TiltedSurface({ children, className = "", amplitude = 7, scale: hoverScale = 1.018 }: TiltedSurfaceProps) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);
  const scale = useSpring(1, spring);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(y * amplitude * -2);
    rotateY.set(x * amplitude * 2);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  };

  return (
    <div
      className={`tilted-surface ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerEnter={() => !reduceMotion && scale.set(hoverScale)}
      onPointerLeave={reset}
    >
      <motion.div className="tilted-surface-inner" style={{ rotateX, rotateY, scale }}>
        {children}
      </motion.div>
    </div>
  );
}
