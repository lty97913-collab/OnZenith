"use client";

import { ArrowsClockwise, CheckCircle, WarningCircle, WifiHigh } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { RevealTitle } from "./ui/reveal-title";

type Device = "monitor" | "feeder";
type Status = "connected" | "syncing" | "attention";

const deviceData = {
  monitor: { name: "健康监测器", image: "/generated/health-monitor.png", copy: "以低干扰方式整理日常活动与休息线索。" },
  feeder: { name: "智能营养设备", image: "/generated/smart-feeder.png", copy: "将计划、餐次与设备状态保持在同一条体验链路中。" },
};

const statusContent = {
  connected: { label: "已连接", icon: CheckCircle },
  syncing: { label: "同步中", icon: ArrowsClockwise },
  attention: { label: "需关注", icon: WarningCircle },
};

export function ConnectedDevice() {
  const [device, setDevice] = useState<Device>("monitor");
  const [status, setStatus] = useState<Status>("connected");
  const reduceMotion = useReducedMotion();
  const CurrentStatusIcon = statusContent[status].icon;

  useEffect(() => {
    if (status !== "syncing") return;
    const timer = window.setTimeout(() => setStatus("connected"), reduceMotion ? 0 : 1200);
    return () => window.clearTimeout(timer);
  }, [status, reduceMotion]);

  const chooseDevice = (next: Device) => {
    setDevice(next);
    setStatus("syncing");
  };

  return (
    <section className="section device-section" id="technology">
      <div className="container device-grid">
        <div className="device-copy">
          <p className="section-label">Connected device</p>
          <h2><RevealTitle>设备应该安静地工作，<br />清楚地回应。</RevealTitle></h2>
          <p>{deviceData[device].copy}</p>
          <div className="device-toggle" aria-label="设备切换">
            <button type="button" className={device === "monitor" ? "active" : ""} onClick={() => chooseDevice("monitor")}>健康监测</button>
            <button type="button" className={device === "feeder" ? "active" : ""} onClick={() => chooseDevice("feeder")}>智能营养</button>
          </div>
          <div className={`device-status status-${status}`} aria-live="polite">
            <CurrentStatusIcon size={20} className={status === "syncing" && !reduceMotion ? "spin" : ""} />
            <div><span>设备状态</span><strong>{statusContent[status].label}</strong></div>
          </div>
          <div className="status-actions">
            <button type="button" onClick={() => setStatus("syncing")}><WifiHigh size={18} /> 重新同步</button>
            <button type="button" onClick={() => setStatus("attention")}><WarningCircle size={18} /> 查看关注状态</button>
          </div>
        </div>
        <div className="device-visual">
          <AnimatePresence mode="wait">
            <motion.div key={device} initial={reduceMotion ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
              <Image src={deviceData[device].image} alt={`${deviceData[device].name}概念产品图`} width={1200} height={900} sizes="(max-width: 800px) 100vw, 50vw" />
            </motion.div>
          </AnimatePresence>
          <span className="device-caption">概念产品视觉 · 非量产规格</span>
        </div>
      </div>
    </section>
  );
}
