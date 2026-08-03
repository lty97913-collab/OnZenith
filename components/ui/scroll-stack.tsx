"use client";

import Lenis from "lenis";
import { useCallback, useLayoutEffect, useRef, type ReactNode } from "react";

export function ScrollStackItem({ children }: { children: ReactNode }) {
  return <article className="scroll-stack-card">{children}</article>;
}

type ScrollStackProps = {
  children: ReactNode;
  itemDistance?: number;
  itemStackDistance?: number;
  baseScale?: number;
};

export function ScrollStack({ children, itemDistance = 90, itemStackDistance = 24, baseScale = 0.92 }: ScrollStackProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const frameRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const update = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const end = root.querySelector<HTMLElement>(".scroll-stack-end");
    if (!end) return;
    const scrollTop = window.scrollY;
    const rootTop = root.getBoundingClientRect().top + scrollTop;
    const stackPosition = window.innerHeight * 0.18;
    const pinEnd = end.getBoundingClientRect().top + scrollTop - window.innerHeight * 0.46;

    cardsRef.current.forEach((card, index) => {
      const cardTop = rootTop + card.offsetTop;
      const pinStart = cardTop - stackPosition - itemStackDistance * index;
      const progress = Math.min(1, Math.max(0, (scrollTop - pinStart) / Math.max(1, card.offsetHeight * 0.72)));
      const targetScale = baseScale + index * 0.025;
      const scale = 1 - progress * (1 - targetScale);
      const translateY = scrollTop < pinStart
        ? 0
        : Math.min(scrollTop, pinEnd) - cardTop + stackPosition + itemStackDistance * index;
      card.style.transform = `translate3d(0, ${Math.max(0, translateY)}px, 0) scale(${scale})`;
      card.style.filter = index < cardsRef.current.length - 1 && scrollTop > pinStart + card.offsetHeight
        ? `blur(${Math.min(2.2, (scrollTop - pinStart - card.offsetHeight) / 320)}px)`
        : "";
    });
  }, [baseScale, itemStackDistance]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    cardsRef.current = Array.from(root.querySelectorAll<HTMLElement>(".scroll-stack-card"));
    cardsRef.current.forEach((card, index) => {
      card.style.marginBottom = index === cardsRef.current.length - 1 ? "0" : `${itemDistance}px`;
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: true, lerp: 0.12 });
    lenis.on("scroll", update);
    const raf = (time: number) => {
      lenis.raf(time);
      frameRef.current = requestAnimationFrame(raf);
    };
    frameRef.current = requestAnimationFrame(raf);
    lenisRef.current = lenis;
    update();
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      lenis.destroy();
      cardsRef.current.forEach((card) => { card.style.transform = ""; card.style.filter = ""; });
      cardsRef.current = [];
      lenisRef.current = null;
    };
  }, [itemDistance, update]);

  return (
    <div className="scroll-stack" ref={rootRef}>
      <div className="scroll-stack-inner">{children}<div className="scroll-stack-end" /></div>
    </div>
  );
}
