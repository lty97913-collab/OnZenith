"use client";

import { ArrowUp, BowlFood, ChatCircleDots, DeviceMobile, Pulse, Sparkle } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { RevealTitle } from "./ui/reveal-title";

type Message = { role: "assistant" | "user"; text: string };

const prompts = [
  { label: "今天为什么活动少了？", icon: Pulse },
  { label: "晚餐需要调整吗？", icon: BowlFood },
  { label: "设备是否正常？", icon: DeviceMobile },
];

function createReply(input: string) {
  if (/设备|连接|同步/.test(input)) return "Milo 的项圈与喂食器目前都在线，最近一次同步在 2 分钟前。电量充足，暂时不需要处理。";
  if (/吃|餐|营养|喂/.test(input)) return "今天三餐已按示例计划完成。晚餐份量可以保持不变，并继续观察饮水与进食速度。";
  if (/活动|运动|走|跑/.test(input)) return "今天午后活动比示例基线低 12%，但休息节奏稳定。可以先安排一次轻松散步，若持续变化再咨询专业人士。";
  return "我会把活动、休息、饮食和设备状态放在一起理解。就目前的示例数据看，今天整体平稳；你也可以问我更具体的一件事。";
}

export function AiGuardian() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "早上好。Milo 昨晚休息稳定，早餐已完成，设备都在线。你想先了解哪一件事？" },
  ]);
  const [input, setInput] = useState("");
  const reduceMotion = useReducedMotion();

  const send = (value: string) => {
    const clean = value.trim();
    if (!clean) return;
    setMessages((current) => [...current, { role: "user", text: clean }, { role: "assistant", text: createReply(clean) }]);
    setInput("");
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    send(input);
  };

  return (
    <section className="ai-guardian" id="guardian" aria-labelledby="guardian-title">
      <div className="container ai-guardian-grid">
        <div className="ai-guardian-copy">
          <p className="section-label">AI Guardian</p>
          <h2 id="guardian-title"><RevealTitle>AI 守护，<br />陪你读懂每个日常。</RevealTitle></h2>
          <p>它不替你做决定，而是把零散信号整理成清楚、温和的对话，让每一次照护都有上下文。</p>
          <div className="guardian-pet">
            <Image src="/generated/card-cat-v2.png" alt="Momo 猫咪档案" width={66} height={66} />
            <div><strong>Milo 与 Momo</strong><span><i /> 今日状态平稳</span></div>
          </div>
        </div>

        <div className="guardian-chat" aria-label="AI 守护示例对话">
          <div className="guardian-chat-head">
            <span className="guardian-ai-mark"><Sparkle size={18} weight="fill" /></span>
            <div><strong>宠衡 AI 守护</strong><span>基于示例日常数据</span></div>
            <span className="guardian-online">在线</span>
          </div>
          <div className="guardian-messages" aria-live="polite">
            <AnimatePresence initial={false}>
              {messages.slice(-4).map((message, index) => (
                <motion.p
                  className={`guardian-message ${message.role}`}
                  key={`${message.role}-${index}-${message.text}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                >
                  {message.text}
                </motion.p>
              ))}
            </AnimatePresence>
          </div>
          <div className="guardian-prompts">
            {prompts.map(({ label, icon: Icon }) => (
              <button type="button" key={label} onClick={() => send(label)}><Icon size={15} /> {label}</button>
            ))}
          </div>
          <form className="guardian-input" onSubmit={submit}>
            <ChatCircleDots size={19} aria-hidden="true" />
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="问问今天的状态…" aria-label="向 AI 守护提问" />
            <button type="submit" aria-label="发送"><ArrowUp size={18} /></button>
          </form>
          <p className="guardian-disclaimer">示例回答不构成医疗诊断；紧急情况请及时联系专业兽医。</p>
        </div>
      </div>
    </section>
  );
}
