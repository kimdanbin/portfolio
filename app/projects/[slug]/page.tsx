import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "../../components/Shell";
import Tags from "../../components/Tags";
import { getProject, projects, type Block, type ProjectDetail } from "../../projects";

// 빌드할 때 프로젝트마다 페이지를 미리 만들어 둔다
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} | 김단빈`,
    description: `${project.name}: ${project.summary}`,
  };
}

function Mine() {
  return (
    <span className="ml-2 rounded bg-highlight px-1.5 py-0.5 text-[11px] font-semibold text-ink">
      본인 구현
    </span>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p className="leading-relaxed">{block.text}</p>;
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="space-y-2">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-3 leading-relaxed">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-paper">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case "sub":
      return (
        <h4 className="pt-4 font-semibold text-ink">
          {block.text}
          {block.code && (
            <code className="mt-1 block w-fit rounded bg-black/5 px-2 py-0.5 font-mono text-xs font-normal text-body">
              {block.code}
            </code>
          )}
        </h4>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ink/70">
                {block.head.map((h) => (
                  <th key={h} className="py-2 pr-4 font-semibold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-black/5 align-top ${
                    block.mine?.includes(i) ? "bg-highlight/50" : ""
                  }`}
                >
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`py-2.5 pr-4 leading-relaxed ${j === 0 ? "font-medium text-ink" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.mine && (
            <p className="mt-2 text-xs text-muted">노란색으로 표시한 줄이 제가 구현한 부분입니다.</p>
          )}
        </div>
      );
    case "dl":
      return (
        <dl className="space-y-5">
          {block.items.map(({ term, desc }) => (
            <div key={term}>
              <dt className="font-semibold text-ink">{term}</dt>
              <dd className="mt-1.5 leading-relaxed">
                {Array.isArray(desc) ? (
                  <ul className="list-disc space-y-1.5 pl-5">
                    {desc.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                ) : (
                  desc
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
    case "stats":
      return (
        <div className="grid gap-3 sm:grid-cols-3">
          {block.items.map((s) => (
            <div key={s.label} className="rounded-xl border border-black/5 bg-white p-4">
              <p className="text-xs font-semibold text-muted">{s.label}</p>
              <p className="mt-1 text-sm">
                <span className="text-muted">{s.before} → </span>
                <span className="text-xl font-bold text-ink">{s.after}</span>
              </p>
            </div>
          ))}
        </div>
      );
    case "gallery":
      return (
        <div className={`grid gap-6 ${block.items.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {block.items.map((img) => (
            <figure key={img.src}>
              <a href={img.src} target="_blank" rel="noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full rounded-lg border border-black/5 bg-white"
                />
              </a>
              <figcaption className="mt-2 text-sm">
                <span className="font-semibold text-ink">{img.caption}</span>
                {img.mine && <Mine />}
                {img.desc && <span className="mt-0.5 block text-muted">{img.desc}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      );
  }
}

function InfoTable({ project }: { project: ProjectDetail }) {
  const rows: [string, React.ReactNode][] = [
    ["진행 기간", project.period],
    ["구분", project.course],
    ["팀", project.team],
  ];
  if (project.purpose) rows.push(["목적", project.purpose]);
  rows.push([
    "내가 맡은 것",
    <ul key="role" className="list-disc space-y-1 pl-5">
      {project.role.map((r) => (
        <li key={r}>{r}</li>
      ))}
    </ul>,
  ]);
  if (project.aiTool) rows.push(["AI 코딩 도구", project.aiTool]);
  if (project.status) rows.push(["사용/운영 여부", project.status]);
  if (project.repo) {
    rows.push([
      "저장소",
      <span key="repo">
        {project.repo.url ? (
          <a
            href={project.repo.url}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent hover:underline"
          >
            {project.repo.label} ↗
          </a>
        ) : (
          <span className="font-medium text-ink">{project.repo.label}</span>
        )}
        {project.repo.note && <span className="block text-muted">{project.repo.note}</span>}
      </span>,
    ]);
  }
  if (project.contribution) rows.push(["기여 기록", project.contribution]);

  return (
    <dl className="divide-y divide-black/5 rounded-2xl border border-black/5 bg-white px-5 text-sm shadow-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
          <dt className="font-semibold text-muted">{label}</dt>
          <dd className="leading-relaxed">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <Shell>
      <Link href="/#projects" className="text-sm font-semibold text-muted hover:text-ink">
        ← 전체 프로젝트
      </Link>

      <header className="mt-6 mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-ink">{project.name}</h2>
        <p className="mt-2 text-lg">{project.summary}</p>
        {project.highlights && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="핵심 기록">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="rounded-md border border-ink/10 bg-white px-3 py-1.5 text-sm font-semibold text-ink"
              >
                {h}
              </li>
            ))}
          </ul>
        )}
        <Tags tags={project.tech} />
      </header>

      <InfoTable project={project} />

      {project.sections.map((section) => (
        <section key={section.title} className="mt-14">
          <h3 className="mb-5 text-xl font-bold text-ink">{section.title}</h3>
          <div className="space-y-4">
            {section.blocks.map((block, i) => (
              <BlockView key={i} block={block} />
            ))}
          </div>
        </section>
      ))}

      <nav
        className="mt-20 grid gap-4 border-t border-black/10 pt-8 text-sm sm:grid-cols-2"
        aria-label="다른 프로젝트"
      >
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="group">
            <span className="text-muted">← 이전 프로젝트</span>
            <span className="block font-semibold text-ink group-hover:text-accent">{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className="group sm:text-right">
            <span className="text-muted">다음 프로젝트 →</span>
            <span className="block font-semibold text-ink group-hover:text-accent">{next.name}</span>
          </Link>
        )}
      </nav>
    </Shell>
  );
}
