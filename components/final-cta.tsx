import { ArrowRight, Pulse } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { RevealTitle } from "./ui/reveal-title";

export function FinalCta() {
  return (
    <section className="final-cta" id="contact">
      <div className="container final-cta-inner">
        <div><p className="section-label">A clearer life together</p><h2><RevealTitle>一起抵达，更可理解的陪伴。</RevealTitle></h2><p>探索 ONZENITH 如何把健康洞察、设备与营养体验连接成一个完整系统。</p></div>
        <div className="final-actions">
          <a className="button button-primary" href="#experience"><Pulse size={18} /> 打开健康概览</a>
          <Link className="button button-outline" href="/story">阅读品牌故事 <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}
