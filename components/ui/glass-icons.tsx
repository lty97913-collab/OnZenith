"use client";

import type { ReactNode } from "react";

export type GlassIconItem = {
  icon: ReactNode;
  color: string;
  label: string;
  number: string;
  copy: string;
};

export function GlassIcons({ items }: { items: GlassIconItem[] }) {
  return (
    <div className="glass-icon-grid">
      {items.map((item) => (
        <article className="glass-icon-card" key={item.number} tabIndex={0}>
          <span className="glass-icon-number">{item.number}</span>
          <span className="glass-icon-button" aria-hidden="true">
            <span className="glass-icon-back" style={{ background: item.color }} />
            <span className="glass-icon-front"><span>{item.icon}</span></span>
          </span>
          <h3>{item.label}</h3>
          <p>{item.copy}</p>
        </article>
      ))}
    </div>
  );
}
