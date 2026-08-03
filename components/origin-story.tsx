"use client";

import { Circle, Sparkle } from "@phosphor-icons/react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { RevealTitle } from "./ui/reveal-title";

const chapters = [
  { number: "01", title: "看见分散的信号", copy: "我们从那些很小、很日常，却常被忽略的变化开始。" },
  { number: "02", title: "建立共同的语言", copy: "让技术语言变得清楚，让健康信息回到生活语境。" },
  { number: "03", title: "走向更深的理解", copy: "每一次连接，最终都服务于人与宠物之间的关系。" },
];

export function OriginStory() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["3%", "-3%"]);

  return (
    <section className="origin" id="story" ref={ref}>
      <motion.div className="origin-image" style={{ x }} aria-hidden="true">
        <Image src="/generated/card-cat-v2.png" alt="" fill sizes="100vw" />
      </motion.div>
      <div className="container origin-inner">
        <div className="origin-head"><p className="section-label">Origin of ONZENITH</p><h2><RevealTitle>从一个很简单的问题开始：<br />今天，它过得好吗？</RevealTitle></h2></div>
        <div className="origin-chapters">
          {chapters.map((chapter, index) => (
            <motion.article key={chapter.number} initial={reduceMotion ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: index * 0.08 }}>
              <span>{chapter.number}</span>
              {index === chapters.length - 1 ? <Sparkle size={22} /> : <Circle size={18} weight="fill" />}
              <h3>{chapter.title}</h3><p>{chapter.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
