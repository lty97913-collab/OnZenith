"use client";

import { ArrowDown, ArrowRight, Heart } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { TrueFocus } from "./ui/true-focus";

export function Hero() {
  const [activated, setActivated] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="top">
      <div className="hero-media" aria-hidden="true">
        <motion.div
          className="hero-image-wrap"
          animate={activated && !reduceMotion ? { scale: 1.035, filter: "saturate(1.14) brightness(1.03)" } : { scale: 1, filter: "saturate(1) brightness(1)" }}
          transition={{ type: "spring", stiffness: 100, damping: 18 }}
        >
          <Image src="/generated/hero-pets-v2.png" alt="一只戴着绿色玩具环的黑色狗狗和探头的黑白猫咪" fill loading="eager" fetchPriority="high" sizes="100vw" />
        </motion.div>
      </div>
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-kicker">For every wag, purr &amp; little moment</p>
          <h1><TrueFocus words={["更懂它们，", "也更享受陪伴。"]} /></h1>
          <p className="hero-lede">把活动、休息、饮食和设备状态放在一个清楚好用的体验里，让照护少一点紧张，多一点默契。</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">
              看看今天怎么样 <ArrowRight size={18} aria-hidden="true" />
            </a>
            <button className="button button-quiet" type="button" onClick={() => setActivated((value) => !value)} aria-pressed={activated}>
              <Heart size={18} weight={activated ? "fill" : "regular"} aria-hidden="true" /> {activated ? "它们收到啦" : "和它们打个招呼"}
            </button>
          </div>
          <p className="hero-disclosure">概念体验使用示例数据，不替代专业医疗建议。</p>
        </motion.div>
        <div className="hero-status" aria-live="polite">
          <span className={activated ? "status-dot status-dot-active" : "status-dot"} />
          {activated ? "今日好心情已送达" : "Milo 与 Momo 正在线"}
        </div>
      </div>
      <a className="scroll-cue" href="#relation" aria-label="向下浏览">
        <ArrowDown size={19} aria-hidden="true" />
      </a>
    </section>
  );
}
