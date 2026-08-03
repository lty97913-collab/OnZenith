import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONZENITH - 更懂宠物的日常陪伴",
  description:
    "ONZENITH 连接健康观察、日常活动、营养计划与智能设备，让每一次陪伴都更轻松、更可理解。",
  icons: {
    icon: "/brand/onzenith-icon-512.png",
    apple: "/brand/onzenith-icon-512.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
