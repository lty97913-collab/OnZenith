import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { BrandAvatar } from "@/components/brand-avatar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LogoVariantCycle } from "@/components/logo-variant-cycle";
import { ScrollStack, ScrollStackItem } from "@/components/ui/scroll-stack";
import { RevealTitle } from "@/components/ui/reveal-title";

export const metadata: Metadata = {
  title: "品牌故事｜ONZENITH 宠衡",
  description: "了解 ONZENITH 宠衡如何以双北斗为结构原点，让技术真正服务生命，让智能真正进入陪伴。",
};

const principles = [
  {
    number: "01",
    title: "更精准",
    copy: "从个体差异与真实日常出发，理解每一只宠物。",
  },
  {
    number: "02",
    title: "更持续",
    copy: "让健康观察回到每一天，形成连贯、可理解的长期记录。",
  },
  {
    number: "03",
    title: "更可信",
    copy: "以清楚的边界与透明的表达，让每一次连接更安心。",
  },
];

function OrbitMark() {
  return (
    <svg className="story-orbit-mark" viewBox="0 0 520 240" aria-hidden="true">
      <path d="M18 162C92 34 326 3 502 78" />
      <path d="M8 188C138 266 394 242 510 116" />
      <circle cx="151" cy="60" r="7" />
      <circle cx="407" cy="202" r="7" />
      <path className="story-energy-line" d="M210 169c28-44 62-67 103-67 30 0 51 13 64 38" />
    </svg>
  );
}

export default function BrandStoryPage() {
  return (
    <>
      <Header />
      <main className="story-page" id="top">
        <section className="story-hero" aria-labelledby="story-title">
          <div className="story-hero-media" aria-hidden="true">
            <Image
              src="/generated/hero-pets-v2.png"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="container story-hero-inner">
            <div className="story-hero-copy">
              <h1 id="story-title"><RevealTitle>让技术真正服务生命，<br />让智能真正进入陪伴。</RevealTitle></h1>
              <p>以双北斗为结构原点，以奔跑中的能量体为生命隐喻，构建宠物智能体时代的品牌视觉系统。</p>
              <a className="story-scroll" href="#mission" aria-label="继续阅读品牌使命">
                <ArrowDown size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="story-mission" id="mission" aria-labelledby="mission-title">
          <div className="container">
            <div className="story-mission-top">
              <div className="story-mission-copy">
                <h2 id="mission-title"><RevealTitle>让智能，<br />真正进入陪伴。</RevealTitle></h2>
                <p>宠衡不是传统宠物服务品牌，而是以更精准、更持续、更可信的方式，重塑宠物、主人与系统之间的关系网络。</p>
              </div>
              <div className="story-mission-media">
                <Image
                  src="/generated/card-puppy-v2.png"
                  alt="正在开心奔跑的幼犬"
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
                <OrbitMark />
              </div>
            </div>

            <ScrollStack itemDistance={84} itemStackDistance={24} baseScale={0.93}>
              {principles.map((principle) => (
                <ScrollStackItem key={principle.number}>
                  <span>{principle.number}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.copy}</p>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        </section>

        <section className="story-origin-detail" aria-labelledby="origin-detail-title">
          <div className="container story-origin-detail-inner">
            <div className="story-origin-detail-copy">
              <h2 id="origin-detail-title"><RevealTitle>从方向出发，<br />向生命奔跑。</RevealTitle></h2>
              <p>双北斗提供秩序与方向，奔跑的能量体回应生命的活力。两者相遇，成为 ONZENITH 宠衡持续理解、连接与陪伴的起点。</p>
              <div className="story-actions">
                <Link className="button button-primary" href="/">
                  返回官网首页 <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link className="story-text-link" href="/#system">
                  查看智能系统 <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="story-origin-media"><LogoVariantCycle /></div>
          </div>
        </section>
      </main>
      <Footer />
      <BrandAvatar />
    </>
  );
}
