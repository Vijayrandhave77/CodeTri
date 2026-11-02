"use client";

import React, { useEffect, useState } from "react";
import { Compass, AlertCircle, Cpu, TrendingUp, Layers } from "lucide-react";

interface QuickNavProps {
  hasChallenge?: boolean;
  hasSolution?: boolean;
  hasResults?: boolean;
  hasTechStack?: boolean;
}

export default function CaseStudyQuickNav({
  hasChallenge = true,
  hasSolution = true,
  hasResults = true,
  hasTechStack = true,
}: QuickNavProps) {
  const [activeSection, setActiveSection] = useState("overview");

  const items = [
    { id: "overview", label: "Overview", icon: Compass },
    ...(hasChallenge ? [{ id: "challenge", label: "The Challenge", icon: AlertCircle }] : []),
    ...(hasSolution ? [{ id: "solution", label: "Solution & Strategy", icon: Cpu }] : []),
    ...(hasResults ? [{ id: "results", label: "Impact & Results", icon: TrendingUp }] : []),
    ...(hasTechStack ? [{ id: "tech-stack", label: "Tech Stack", icon: Layers }] : []),
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = items.length - 1; i >= 0; i--) {
        const el = document.getElementById(items[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(items[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav aria-label="Case Study Sections" className="bg-white/80 backdrop-blur-md rounded-2xl p-2 border border-slate-200/80 shadow-2xs">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              type="button"
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? "bg-[#064268] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#064268] hover:bg-slate-100"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#64bcd0]" : "text-slate-400"}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

