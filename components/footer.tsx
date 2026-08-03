import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "智能系统", href: "/#system" },
  { label: "健康体验", href: "/#experience" },
  { label: "智能设备", href: "/#technology" },
  { label: "AI 守护", href: "/#guardian" },
  { label: "品牌故事", href: "/story" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand"><Link className="wordmark" href="/"><Image src="/brand/onzenith-logo-white.png" alt="ONZENITH" width={275} height={36} /></Link><p>Health intelligence for life together.</p></div>
        <nav aria-label="页脚导航">{links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</nav>
        <div className="footer-contact"><span>概念官网演示</span><strong>正式联系方式将在发布时提供</strong><p>不提供医疗诊断或紧急服务。</p></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 ONZENITH</span><span>Designed for clarity, care and connection.</span></div>
    </footer>
  );
}
