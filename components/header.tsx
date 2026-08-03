"use client";

import { List, X } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { id: "system", label: "智能系统", href: "/#system" },
  { id: "experience", label: "健康体验", href: "/#experience" },
  { id: "technology", label: "智能设备", href: "/#technology" },
  { id: "guardian", label: "AI 守护", href: "/#guardian" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("system");
  const currentActive = pathname === "/" ? active : "";
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const observers = navItems.map(({ id }) => {
      const node = document.getElementById(id);
      if (!node) return null;
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(id),
        { rootMargin: "-28% 0px -62% 0px" },
      );
      observer.observe(node);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>("a, button");
    focusable?.[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="ONZENITH 首页">
          <Image src="/brand/onzenith-logo-black.png" alt="ONZENITH" width={275} height={36} priority />
        </Link>
        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item) => (
            <Link
              aria-current={currentActive === item.id ? "page" : undefined}
              className={currentActive === item.id ? "active" : ""}
              href={item.href}
              key={item.id}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="header-cta" href="/register">
          开启陪伴
        </Link>
        <button
          ref={triggerRef}
          className="menu-trigger"
          type="button"
          aria-label="打开导航菜单"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <List size={24} weight="regular" aria-hidden="true" />
        </button>
      </div>

      {open ? (
        <div className="mobile-menu-layer" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && closeMenu()}>
          <div id="mobile-menu" className="mobile-menu" ref={panelRef} role="dialog" aria-modal="true" aria-label="移动端导航">
            <div className="mobile-menu-head">
              <span className="wordmark"><Image src="/brand/onzenith-logo-black.png" alt="ONZENITH" width={275} height={36} /></span>
              <button type="button" className="icon-button" aria-label="关闭导航菜单" onClick={closeMenu}>
                <X size={24} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="移动端主导航">
              {navItems.map((item, index) => (
                <Link href={item.href} key={item.id} onClick={closeMenu}>
                  <span>0{index + 1}</span>{item.label}
                </Link>
              ))}
            </nav>
            <Link className="button button-primary mobile-menu-cta" href="/register" onClick={closeMenu}>
              开启陪伴
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
