"use client";

import { ArrowRight, CheckCircle, Heart, PawPrint, ShieldCheck } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { RevealTitle } from "./ui/reveal-title";

export function RegistrationForm() {
  const [complete, setComplete] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setComplete(true);
  };

  return (
    <div className="register-panel">
      <AnimatePresence mode="wait">
        {complete ? (
          <motion.div className="register-success" key="success" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <span><CheckCircle size={42} weight="fill" /></span>
            <p className="section-label">Welcome together</p>
            <h2><RevealTitle>陪伴档案已准备好。</RevealTitle></h2>
            <p>这是概念体验的注册完成状态。产品正式上线后，我们会在获得许可后继续完成设备连接与健康基线设置。</p>
            <Link className="button button-primary" href="/#experience">进入健康体验 <ArrowRight size={18} /></Link>
          </motion.div>
        ) : (
          <motion.form className="register-form" key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="register-form-head">
              <span><PawPrint size={23} weight="fill" /></span>
              <div><strong>创建陪伴档案</strong><p>先认识你和它，约 1 分钟完成</p></div>
            </div>
            <div className="register-fields">
              <label><span>你的称呼</span><input name="owner" placeholder="例如：林可" required autoComplete="name" /></label>
              <label><span>联系邮箱</span><input name="email" type="email" placeholder="name@example.com" required autoComplete="email" /></label>
              <label><span>宠物名字</span><input name="pet" placeholder="例如：Milo" required /></label>
              <label><span>它是</span><select name="species" defaultValue="dog"><option value="dog">狗狗</option><option value="cat">猫猫</option><option value="other">其他伙伴</option></select></label>
              <fieldset>
                <legend>最想先关注什么？</legend>
                <label><input type="radio" name="focus" value="activity" defaultChecked /><span>活动与休息</span></label>
                <label><input type="radio" name="focus" value="nutrition" /><span>饮食与营养</span></label>
                <label><input type="radio" name="focus" value="device" /><span>设备状态</span></label>
              </fieldset>
            </div>
            <button className="button register-submit" type="submit">开启陪伴 <Heart size={18} weight="fill" /></button>
            <p className="register-privacy"><ShieldCheck size={16} /> 提交即表示同意仅将示例信息用于本次概念体验。</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
