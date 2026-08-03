"use client";

import { ActivityIcon as Activity, BowlFood, CheckCircle, Info, Moon, TrendUp } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { SectionHeading } from "./section-heading";

type Tab = "overview" | "activity" | "nutrition";

const tabData = {
  overview: { label: "概览", title: "今日状态平稳", copy: "活动、休息与饮食均在示例基线范围内。", values: [42, 58, 52, 68, 63, 78, 72], unit: "综合趋势" },
  activity: { label: "活动", title: "午后活动更集中", copy: "15:00 至 18:00 出现一段连续活动。", values: [26, 44, 32, 72, 83, 61, 48], unit: "活动强度" },
  nutrition: { label: "营养", title: "进食节奏规律", copy: "三次进食均已完成，时间分布保持稳定。", values: [34, 62, 42, 76, 50, 68, 59], unit: "进食节律" },
};

export function Dashboard() {
  const [tab, setTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(false);
  const [tooltip, setTooltip] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const data = tabData[tab];

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), reduceMotion ? 0 : 280);
    return () => window.clearTimeout(timer);
  }, [loading, reduceMotion]);

  const chooseTab = (key: Tab) => {
    if (key === tab) return;
    setLoading(true);
    setTab(key);
  };

  return (
    <section className="section dashboard-section" id="experience">
      <div className="container">
        <SectionHeading align="center" label="A friendly daily view" title="一眼读懂今天的状态" body="重要信息集中在一个清楚、可操作的日常概览中，少一些表格，多一些真正有用的提示。" />
        <div className="dashboard-shell">
          <div className="dashboard-topbar">
            <div className="pet-profile"><span className="pet-avatar"><Image src="/generated/card-puppy-v2.png" alt="Milo" width={64} height={64} /></span><div><strong>Milo</strong><span>Golden Retriever · 示例档案</span></div></div>
            <div className="dashboard-status"><CheckCircle size={18} weight="fill" /> 数据已同步</div>
          </div>
          <div className="dashboard-tabs" role="tablist" aria-label="健康概览视图">
            {(Object.keys(tabData) as Tab[]).map((key) => (
              <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => chooseTab(key)}>{tabData[key].label}</button>
            ))}
          </div>
          <div className="dashboard-content">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="loading" className="dashboard-loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-label="正在更新数据">
                  <span /><span /><span />
                </motion.div>
              ) : (
                <motion.div key={tab} className="dashboard-data" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="dashboard-summary">
                    <p className="dashboard-overline">{data.unit}</p>
                    <h3>{data.title}</h3>
                    <p>{data.copy}</p>
                    <div className="dashboard-insight"><TrendUp size={19} /> 相比示例基线保持稳定</div>
                  </div>
                  <div className="chart-panel">
                    <div className="chart-head"><span>过去 7 天</span><span><Info size={16} /> 点击数据柱查看数值</span></div>
                    <div className="bar-chart" aria-label={`${data.unit}七日示例柱状图`}>
                      {data.values.map((value, index) => (
                        <button
                          key={`${tab}-${index}`}
                          type="button"
                          className="bar-slot"
                          onMouseEnter={() => setTooltip(index)}
                          onMouseLeave={() => setTooltip(null)}
                          onFocus={() => setTooltip(index)}
                          onBlur={() => setTooltip(null)}
                          aria-label={`第 ${index + 1} 天，示例值 ${value}`}
                        >
                          {tooltip === index ? <span className="chart-tooltip">示例值 {value}</span> : null}
                          <motion.span
                            className="bar"
                            initial={reduceMotion ? false : { height: 0 }}
                            whileInView={{ height: `${value}%` }}
                            viewport={{ once: false, amount: 0.55 }}
                            transition={{ duration: 0.72, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
                          />
                          <span className="bar-label">{["一", "二", "三", "四", "五", "六", "日"][index]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="metric-row">
            <div><Activity size={22} /><span>活动</span><strong>74</strong><small>示例分</small></div>
            <div><Moon size={22} /><span>休息</span><strong>8.2</strong><small>示例小时</small></div>
            <div><BowlFood size={22} /><span>饮食</span><strong>3/3</strong><small>示例餐次</small></div>
          </div>
        </div>
        <p className="sample-note">示例数据仅用于展示界面逻辑，不代表真实监测或诊断结果。</p>
      </div>
    </section>
  );
}
