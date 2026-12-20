"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "소개" },
  { id: "journey", label: "걸어온 길" },
  { id: "projects", label: "프로젝트" },
];

// 스크롤 위치에 따라 지금 보고 있는 섹션을 강조하는 왼쪽 메뉴
export default function SectionNav() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="mt-14 hidden lg:block" aria-label="섹션 이동">
      <ul className="space-y-4">
        {sections.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a href={`#${id}`} className="group flex items-center gap-4">
                <span
                  className={`h-px transition-all ${
                    isActive
                      ? "w-16 bg-ink"
                      : "w-8 bg-muted/50 group-hover:w-16 group-hover:bg-ink"
                  }`}
                />
                <span
                  className={`text-sm font-semibold transition-colors ${
                    isActive ? "text-ink" : "text-muted group-hover:text-ink"
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
