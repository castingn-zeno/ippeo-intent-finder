"use client";

import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "프로세스", href: "#process" },
  { label: "Suggest", href: "#demo" },
  { label: "인텐트", href: "#intents" },
  { label: "키워드", href: "#keywords" },
  { label: "패스", href: "#paths" },
  { label: "클러스터", href: "#clusters" },
  { label: "로드맵", href: "#roadmap" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled ? "bg-gray-950/80 backdrop-blur-xl border-b border-white/5" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            이뻐
          </span>
          <span className="text-xs text-gray-500">Intent Finder</span>
        </div>
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs px-3 py-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
