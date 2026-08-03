"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type TrueFocusProps = {
  words: string[];
  interval?: number;
};

export function TrueFocus({ words, interval = 1800 }: TrueFocusProps) {
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [rect, setRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const containerRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setCurrent((value) => (value + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [interval, reduceMotion, words.length]);

  useLayoutEffect(() => {
    const update = () => {
      const container = containerRef.current;
      const word = wordRefs.current[current];
      if (!container || !word) return;
      const parentRect = container.getBoundingClientRect();
      const wordRect = word.getBoundingClientRect();
      setRect({
        x: wordRect.left - parentRect.left,
        y: wordRect.top - parentRect.top,
        width: wordRect.width,
        height: wordRect.height,
      });
    };
    update();
    const observer = new ResizeObserver(update);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [current, words]);

  return (
    <span className="true-focus" ref={containerRef} aria-label={words.join("，")}>
      {words.map((word, index) => (
        <span
          className={`true-focus-word ${current === index ? "is-focused" : ""}`}
          key={word}
          ref={(node) => { wordRefs.current[index] = node; }}
          style={{ filter: reduceMotion || current === index ? "blur(0)" : "blur(2.2px)" }}
        >
          {word}
        </span>
      ))}
      {!reduceMotion ? (
        <motion.span
          className="true-focus-frame"
          animate={rect}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <i className="corner top-left" /><i className="corner top-right" />
          <i className="corner bottom-left" /><i className="corner bottom-right" />
        </motion.span>
      ) : null}
    </span>
  );
}
