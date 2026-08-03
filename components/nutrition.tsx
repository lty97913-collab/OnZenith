"use client";

import { BowlFood, Check, Clock, Drop, Leaf } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SectionHeading } from "./section-heading";

const meals = [
  { time: "08:00", name: "早餐", amount: "120 g", done: true },
  { time: "14:00", name: "轻食", amount: "40 g", done: true },
  { time: "19:00", name: "晚餐", amount: "110 g", done: false },
];

export function Nutrition() {
  const [goal, setGoal] = useState<"steady" | "active">("steady");
  const [saved, setSaved] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section className="section nutrition" id="nutrition">
      <div className="container nutrition-grid">
        <div className="nutrition-copy">
          <SectionHeading label="Nutrition experience" title="让营养计划回到每一餐" body="不追求复杂的数字堆叠，而是把目标、节奏与完成状态组织成容易执行的日常流程。" />
          <div className="goal-switch" aria-label="营养目标选择">
            <button type="button" className={goal === "steady" ? "active" : ""} onClick={() => { setGoal("steady"); setSaved(false); }}>维持日常</button>
            <button type="button" className={goal === "active" ? "active" : ""} onClick={() => { setGoal("active"); setSaved(false); }}>活力支持</button>
          </div>
          <div className="nutrition-facts">
            <p><Leaf size={20} /> 目标表达清晰，不替代专业营养建议</p>
            <p><Clock size={20} /> 可读的进食节奏与完成状态</p>
            <p><Drop size={20} /> 为饮水与食量变化保留观察线索</p>
          </div>
        </div>
        <motion.div className="meal-plan" layout transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 20 }}>
          <div className="meal-plan-head">
            <div><span>今日计划</span><strong>{goal === "steady" ? "维持日常" : "活力支持"}</strong></div>
            <BowlFood size={34} weight="duotone" />
          </div>
          <div className="meal-progress"><span style={{ width: goal === "steady" ? "66%" : "52%" }} /></div>
          <p className="meal-progress-copy">已完成 2 项 · 示例计划</p>
          <div className="meal-list">
            {meals.map((meal) => (
              <div className={meal.done ? "meal-row done" : "meal-row"} key={meal.name}>
                <span className="meal-check">{meal.done ? <Check size={15} weight="bold" /> : null}</span>
                <span>{meal.time}</span><strong>{meal.name}</strong><span>{goal === "steady" ? meal.amount : meal.name === "轻食" ? "55 g" : meal.amount}</span>
              </div>
            ))}
          </div>
          <button className="button button-primary meal-button" type="button" onClick={() => setSaved(true)} disabled={saved}>
            {saved ? <><Check size={17} weight="bold" /> 示例计划已更新</> : "应用示例计划"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
