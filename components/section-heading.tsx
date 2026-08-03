import { RevealTitle } from "./ui/reveal-title";

type Props = {
  label?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({ label, title, body, align = "left", light = false }: Props) {
  return (
    <div className={`section-heading ${align === "center" ? "section-heading-center" : ""} ${light ? "section-heading-light" : ""}`}>
      {label ? <p className="section-label">{label}</p> : null}
      <h2><RevealTitle>{title}</RevealTitle></h2>
      {body ? <p className="section-body">{body}</p> : null}
    </div>
  );
}
