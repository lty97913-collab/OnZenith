import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { RegistrationForm } from "@/components/registration-form";
import { RevealTitle } from "@/components/ui/reveal-title";

export const metadata: Metadata = {
  title: "开启陪伴｜ONZENITH 宠衡",
  description: "创建 ONZENITH 宠衡陪伴档案，开始清楚、可信的日常健康体验。",
};

export default function RegisterPage() {
  return (
    <main className="register-page">
      <Link className="register-wordmark" href="/" aria-label="返回 ONZENITH 首页">
        <Image src="/brand/onzenith-logo-black.png" alt="ONZENITH" width={275} height={36} priority />
      </Link>
      <div className="register-layout">
        <section className="register-intro">
          <Link className="register-back" href="/"><ArrowLeft size={16} /> 返回官网</Link>
          <p className="section-label">Start caring together</p>
          <h1><RevealTitle>从今天开始，<br />更懂它的每一天。</RevealTitle></h1>
          <p>创建一个轻量档案，把活动、休息、饮食与设备状态放进同一段可理解的陪伴里。</p>
          <div className="register-art" aria-hidden="true">
            <Image src="/generated/hero-pets-v2.png" alt="" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </section>
        <RegistrationForm />
      </div>
    </main>
  );
}
