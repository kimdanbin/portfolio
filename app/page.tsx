import Link from "next/link";
import Shell from "./components/Shell";
import Tags from "./components/Tags";
import { about, certificates, extraProjects, journey } from "./data";
import { projects, type ProjectDetail } from "./projects";

function SectionTitle({ children }: { children: React.ReactNode }) {
  // 모바일에서는 섹션 제목이 위에 붙어 따라오고, 데스크톱에서는 왼쪽 메뉴가 그 역할을 한다
  return (
    <h2 className="sticky top-0 z-10 -mx-6 mb-6 bg-paper/90 px-6 py-4 text-sm font-bold tracking-wide text-ink backdrop-blur lg:sr-only">
      {children}
    </h2>
  );
}

// 화면 캡처가 없는 프로젝트는 이름·설명으로 만든 표지를 대신 보여 준다
function TextCover({ project }: { project: ProjectDetail }) {
  return (
    <div className="relative mb-5 flex aspect-video w-full flex-col justify-end overflow-hidden rounded-lg bg-ink p-6 text-paper">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div
        aria-hidden
        className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-accent/50 blur-3xl"
      />
      <p className="relative text-xs font-semibold tracking-widest text-paper/60">
        {project.course}
      </p>
      <p className="relative mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {project.name}
      </p>
      <p className="relative mt-2 text-sm text-paper/80">{project.summary}</p>
    </div>
  );
}

function Highlights({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="핵심 기록">
      {items.map((h) => (
        <li
          key={h}
          className="rounded-md border border-ink/10 bg-paper px-2.5 py-1 text-xs font-semibold text-ink"
        >
          {h}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: ProjectDetail }) {
  return (
    <article className="group relative rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-lg">
      {project.cover ? (
        <div className="mb-5 overflow-hidden rounded-lg border border-black/5 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.cover}
            alt={`${project.name} 화면`}
            className="aspect-video w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <TextCover project={project} />
      )}
      <h3 className="text-lg font-bold text-ink group-hover:text-accent">
        {/* 카드 전체를 누를 수 있게 링크를 카드 크기로 펼친다 */}
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
          {project.name}{" "}
          <span className="inline-block transition group-hover:translate-x-1">→</span>
        </Link>
      </h3>
      <p className="mt-1 text-sm text-muted">
        {project.course} · {project.period}
      </p>
      <p className="mt-3">{project.summary}</p>
      <Highlights items={project.highlights} />
      <h4 className="mt-5 text-sm font-semibold text-ink">내가 맡은 것</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {project.role.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <Tags tags={project.tech} />
    </article>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Shell>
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
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        <h3 className="mt-14 mb-4 text-sm font-bold text-ink">그 외 프로젝트</h3>
        <ul className="divide-y divide-black/5">
          {others.map((p) => (
            <li key={p.slug} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h4 className="font-semibold text-ink">
                  <Link href={`/projects/${p.slug}`} className="hover:text-accent">
                    {p.name} →
                  </Link>
                </h4>
                <span className="text-xs text-muted">
                  {p.course} · {p.period}
                </span>
              </div>
              <p className="mt-1 text-sm">{p.summary}</p>
              <Highlights items={p.highlights} />
            </li>
          ))}
          {extraProjects.map((p) => (
            <li key={p.name} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h4 className="font-semibold text-ink">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer" className="hover:text-accent">
                      {p.name} ↗
                    </a>
                  ) : (
                    p.name
                  )}
                </h4>
                {p.meta && <span className="text-xs text-muted">{p.meta}</span>}
              </div>
              <p className="mt-1 text-sm">{p.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
