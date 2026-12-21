import Link from "next/link";
import SectionNav from "./SectionNav";
import { profile } from "../data";

// 모든 페이지가 함께 쓰는 틀: 왼쪽에 고정되는 이름·소개·메뉴, 오른쪽에 스크롤되는 본문
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-12 lg:px-16">
      <header className="pt-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-24">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            <Link href="/" className="hover:text-accent">
              {profile.name}
            </Link>
          </h1>
          <p className="mt-3 text-lg font-medium text-ink">{profile.role}</p>
          <p className="mt-4 max-w-sm leading-relaxed">{profile.tagline}</p>
          <SectionNav />
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium" aria-label="연락처">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-ink"
            >
              GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className="text-muted hover:text-ink">
              {profile.email}
            </a>
          </li>
        </ul>
      </header>

      <main className="pt-16 pb-16 lg:w-[58%] lg:pt-24">
        {children}
        <footer className="mt-24 text-xs leading-relaxed text-muted">
          Next.js와 Tailwind CSS로 만들고 Vercel로 배포했습니다.
        </footer>
      </main>
    </div>
  );
}
