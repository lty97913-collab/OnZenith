"use client";

import { BellRinging, Brain, DeviceMobile, UserCircle } from "@phosphor-icons/react";
import { SectionHeading } from "./section-heading";
import { GlassIcons } from "./ui/glass-icons";

const steps = [
  { number: "01", title: "设备感知", copy: "设备采集日常状态信号。", icon: DeviceMobile },
  { number: "02", title: "系统整理", copy: "将信息组织为可读趋势。", icon: Brain },
  { number: "03", title: "及时提示", copy: "只在值得关注时出现。", icon: BellRinging },
  { number: "04", title: "共同决策", copy: "最终行动由人确认与选择。", icon: UserCircle },
];

export function Ecosystem() {
  return (
    <section className="section ecosystem">
      <div className="container">
        <SectionHeading align="center" label="Connected ecosystem" title="四步完成一次有意义的连接" body="每一步都简单直观，围绕健康信息如何被理解、提醒与真正使用。" />
        <GlassIcons items={steps.map((step, index) => {
          const StepIcon = step.icon;
          return {
            number: step.number,
            label: step.title,
            copy: step.copy,
            icon: <StepIcon size={28} aria-hidden="true" />,
            color: index % 2 === 0 ? "linear-gradient(145deg, #014fa1, #1475ca)" : "linear-gradient(145deg, #83c509, #4d8d08)",
          };
        })} />
      </div>
    </section>
  );
}
