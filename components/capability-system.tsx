"use client";

import { ActivityIcon as Activity, BowlFood, DeviceMobile, Heartbeat, Icon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "./section-heading";
import { TiltedSurface } from "./ui/tilted-surface";

type Capability = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  detail: string;
  icon: Icon;
  tone: "blue" | "green";
  image: string;
};

const capabilities: Capability[] = [
  { id: "signals", number: "01", title: "健康观察", subtitle: "从小变化里读懂今天", detail: "聚合活动、休息与饮食的示例趋势，让值得留心的变化更容易被看见。", icon: Heartbeat, tone: "blue", image: "/generated/card-cat-v2.png" },
  { id: "activity", number: "02", title: "快乐活动", subtitle: "玩得尽兴，也休息得好", detail: "用简单的时间视图理解运动与安静节奏，不让单个数字制造焦虑。", icon: Activity, tone: "green", image: "/generated/card-puppy-v2.png" },
  { id: "device", number: "03", title: "轻松连接", subtitle: "设备安静工作，状态一眼看懂", detail: "连接监测与喂养设备，用一致、友好的状态语言减少操作负担。", icon: DeviceMobile, tone: "blue", image: "/generated/card-duo-v2.png" },
  { id: "nutrition", number: "04", title: "日常营养", subtitle: "把合适的计划带回每一餐", detail: "围绕日常目标组织喂养节奏，同时保留随时确认与调整的空间。", icon: BowlFood, tone: "green", image: "/generated/card-dachshund-v2.png" },
];

export function CapabilitySystem() {
  const [selected, setSelected] = useState(capabilities[0].id);
  const reduceMotion = useReducedMotion();

  return (
    <section className="section capability" id="system">
      <div className="container">
        <SectionHeading align="center" label="Everyday care" title="四种能力，照顾每个可爱日常" body="每张卡片都直接、好懂：点开任意一张，看看 ONZENITH 如何把复杂的事情变简单。" />
        <div className="capability-grid">
          {capabilities.map((item) => {
            const ActiveIcon = item.icon;
            const active = selected === item.id;
            return (
              <TiltedSurface className="capability-tilt" amplitude={reduceMotion ? 0 : 5} scale={1.018} key={item.id}>
                <button
                  type="button"
                  className={`capability-card capability-${item.tone} ${active ? "is-active" : ""}`}
                  onClick={() => setSelected(item.id)}
                  aria-pressed={active}
                >
                  <Image src={item.image} alt="" fill sizes="(max-width: 680px) 100vw, 50vw" />
                  <span className="capability-shade" aria-hidden="true" />
                  <span className="capability-topline"><span>{item.number}</span><ActiveIcon size={19} weight="regular" aria-hidden="true" /></span>
                  <span className="capability-copy"><span className="capability-card-title">{item.title}</span><span className="capability-card-subtitle">{item.subtitle}</span></span>
                  <AnimatePresence initial={false}>
                    {active ? (
                      <motion.span className="capability-detail" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                        {item.detail}
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </button>
              </TiltedSurface>
            );
          })}
        </div>
      </div>
    </section>
  );
}
