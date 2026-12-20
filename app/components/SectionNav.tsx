"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const sections = [
  { id: "about", label: "소개" },
  { id: "journey", label: "걸어온 길" },
  { id: "projects", label: "프로젝트" },
];

// 스크롤 위치에 따라 지금 보고 있는 섹션을 강조하는 왼쪽 메뉴
// 프로젝트 상세 페이지에서는 "프로젝트"를 강조하고, 누르면 첫 화면의 해당 섹션으로 이동한다
export default function SectionNav() {
  const isHome = usePathname() === "/";
  const [scrolled, setScrolled] = useState("about");
  const active = isHome ? scrolled : "projects";

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setScrolled(entry.target.id);
        });
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <nav className="mt-14 hidden lg:block" aria-label="섹션 이동">
      <ul className="space-y-4">
        {sections.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <Link href={isHome ? `#${id}` : `/#${id}`} className="group flex items-center gap-4">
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
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
