"use client";

import { Heart, Pulse, WifiHigh } from "@phosphor-icons/react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { TiltedSurface } from "./ui/tilted-surface";
import { RevealTitle } from "./ui/reveal-title";

export function Relation() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [38, -38]);

  return (
    <section className="section relation" id="relation" ref={ref}>
      <div className="container relation-grid">
        <motion.div style={{ y: imageY }}>
          <TiltedSurface className="relation-tilt" amplitude={6} scale={1.025}>
            <div className="relation-visual">
              <Image src="/generated/card-puppy-v2.png" alt="叼着玩具开心奔跑的金毛幼犬" fill sizes="(max-width: 800px) 100vw, 48vw" />
              <div className="relation-tag relation-tag-blue"><WifiHigh size={18} /> 状态一眼看懂</div>
              <div className="relation-tag relation-tag-green"><Heart size={18} /> 快乐正在发生</div>
            </div>
          </TiltedSurface>
        </motion.div>
        <div className="relation-copy">
          <p className="section-label">陪伴，可以更轻松</p>
          <h2><RevealTitle>少一点猜测，<br />多一点懂得。</RevealTitle></h2>
          <p>ONZENITH 把零散的日常迹象整理成直观、友好的生活线索，让你更从容地回应每一次撒娇、奔跑与安静休息。</p>
          <div className="relation-points">
            <div><span>01</span><strong>感知</strong><p>捕捉活动、休息与饮食变化。</p></div>
            <div><span>02</span><strong>理解</strong><p>将变化整理为清晰的趋势线索。</p></div>
            <div><span>03</span><strong>行动</strong><p>把提示转化为更从容的日常选择。</p></div>
          </div>
          <div className="relation-note"><Pulse size={18} /> 所有展示均为概念交互与示例数据</div>
        </div>
      </div>
    </section>
  );
}
