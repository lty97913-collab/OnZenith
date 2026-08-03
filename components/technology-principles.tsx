import { Eye, HandPalm, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "./section-heading";

const principles = [
  { number: "01", icon: Eye, title: "看得明白", copy: "状态、来源与示例属性始终清晰可见。" },
  { number: "02", icon: ShieldCheck, title: "保持克制", copy: "不夸大能力，不把相关性表达成诊断。" },
  { number: "03", icon: HandPalm, title: "由人决定", copy: "系统提供线索，重要选择由人确认。" },
];

export function TechnologyPrinciples() {
  return (
    <section className="section principles">
      <div className="container principles-layout">
        <SectionHeading light title="技术存在的意义，是让照护更从容" body="智能不应该制造新的焦虑。ONZENITH 用透明、边界与可控性建立信任。" />
        <div className="principle-list">
          {principles.map((principle) => {
            const PrincipleIcon = principle.icon;
            return (
              <div className="principle-row" key={principle.number}>
                <span>{principle.number}</span><PrincipleIcon size={28} /><div><h3>{principle.title}</h3><p>{principle.copy}</p></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
