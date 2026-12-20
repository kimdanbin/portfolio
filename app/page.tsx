import SectionNav from "./components/SectionNav";
import {
  about,
  certificates,
  featured,
  journey,
  others,
  profile,
  type Project,
} from "./data";

function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label="사용 기술">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  // 모바일에서는 섹션 제목이 위에 붙어 따라오고, 데스크톱에서는 왼쪽 메뉴가 그 역할을 한다
  return (
    <h2 className="sticky top-0 z-10 -mx-6 mb-6 bg-paper/90 px-6 py-4 text-sm font-bold tracking-wide text-ink backdrop-blur lg:sr-only">
      {children}
    </h2>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image}
          alt={`${project.name} 화면`}
          className="mb-5 aspect-video w-full rounded-lg object-cover"
        />
      ) : (
        <div className="mb-5 flex aspect-video w-full items-center justify-center rounded-lg bg-black/5 text-sm text-muted">
          스크린샷 자리
        </div>
      )}
      <h3 className="text-lg font-bold text-ink">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent"
          >
            {project.name} ↗
          </a>
        ) : (
          project.name
        )}
      </h3>
      <p className="mt-1 text-sm text-muted">{project.meta}</p>
      <p className="mt-3">{project.summary}</p>
      <h4 className="mt-4 text-sm font-semibold text-ink">내가 맡은 것</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {project.role.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      {project.problem && (
        <>
          <h4 className="mt-4 text-sm font-semibold text-ink">문제 해결</h4>
          <p className="mt-2 text-sm">{project.problem}</p>
        </>
      )}
      <Tags tags={project.tags} />
    </article>
  );
}

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-12 lg:px-16">
      {/* 왼쪽: 데스크톱에서 고정되는 이름·소개·메뉴 */}
      <header className="pt-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-24">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-ink">{profile.role}</p>
          <p className="mt-4 max-w-sm leading-relaxed">{profile.tagline}</p>
          <SectionNav />
        </div>
        <ul className="mt-8 flex gap-5 text-sm font-medium" aria-label="연락처">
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
            <a
              href={`mailto:${profile.email}`}
              className="text-muted hover:text-ink"
            >
              {profile.email}
            </a>
          </li>
        </ul>
      </header>

      {/* 오른쪽: 스크롤되는 본문 */}
      <main className="pt-16 pb-24 lg:w-[58%] lg:py-24">
        <section id="about" className="mb-24 scroll-mt-16">
          <SectionTitle>소개</SectionTitle>
          <div className="space-y-4 leading-relaxed">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="journey" className="mb-24 scroll-mt-16">
          <SectionTitle>걸어온 길</SectionTitle>
          <ol className="space-y-10">
            {journey.map((item) => (
              <li key={item.title} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <p className="pt-0.5 text-xs font-semibold tracking-wide text-muted">
                  {item.period}
                </p>
                <div>
                  <h3 className="font-semibold text-ink">{item.title}</h3>
                  <p className="text-sm text-muted">{item.org}</p>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
                  )}
                  <Tags tags={item.tags} />
                </div>
              </li>
            ))}
          </ol>

          <h3 className="mt-14 mb-4 text-sm font-bold text-ink">자격·수상</h3>
          <ul className="space-y-2 text-sm">
            {certificates.map((c) => (
              <li key={c.name} className="flex justify-between gap-4">
                <span>{c.name}</span>
                <span className="shrink-0 text-muted">{c.date}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="scroll-mt-16">
          <SectionTitle>프로젝트</SectionTitle>
          <div className="space-y-8">
            {featured.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>

          <h3 className="mt-14 mb-4 text-sm font-bold text-ink">그 외 프로젝트</h3>
          <ul className="divide-y divide-black/5">
            {others.map((p) => (
              <li key={p.name} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h4 className="font-semibold text-ink">
                    {p.github ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-accent"
                      >
                        {p.name} ↗
                      </a>
                    ) : (
                      p.name
                    )}
                  </h4>
                  <span className="text-xs text-muted">{p.meta}</span>
                </div>
                <p className="mt-1 text-sm">{p.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
