import Image from "next/image";
import { featuredProject, projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { buttonClasses } from "../ui/Button";
import { ExternalLink } from "../ui/ExternalLink";
import { SectionHeading } from "../ui/SectionHeading";
import { TagList } from "../ui/Tag";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <SectionHeading
          id="projects-title"
          index="02"
          eyebrow="Projects"
          title="Things I've built"
          description="A live marketplace I own end to end, plus selected work from past roles."
        />
        <FeaturedProject />
        <h3 data-reveal className="mt-24 mb-8 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-muted">
          More work
        </h3>
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.title} data-reveal style={{ "--delay": `${i * 120}ms` } as React.CSSProperties}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FeaturedProject() {
  const p = featuredProject;
  return (
    <div data-reveal="scale" className="gradient-ring tilt rounded-[2rem] shadow-[0_30px_80px_-30px_var(--accent)]">
      <article aria-labelledby="featured-title" className="spotlight rounded-[2rem] bg-surface p-6 sm:p-12">
        <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-accent" />
          Featured case study · Live
        </p>
        <h3 id="featured-title" className="mt-5 font-display text-3xl font-bold sm:text-5xl">
          {p.title}
        </h3>
        <p className="mt-1 font-mono text-sm text-muted">{p.period}</p>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed">{p.summary}</p>

        <div className="mt-8 rounded-2xl border-l-4 border-accent-2 bg-bg/60 p-5">
          <h4 className="font-mono text-sm font-semibold text-accent-2">The problem</h4>
          <p className="mt-2 max-w-3xl leading-relaxed">{p.problem}</p>
        </div>

        <h4 className="mt-10 font-mono text-sm font-semibold text-accent-2">Key decisions</h4>
        <ul className="mt-4 grid gap-6 sm:grid-cols-2">
          {p.decisions.map((decision) => (
            <li
              key={decision.title}
              className="rounded-2xl border border-border bg-bg/60 p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="font-semibold">{decision.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{decision.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <TagList items={p.stack} label={`${p.title} technologies`} />
          <div className="flex shrink-0 flex-wrap gap-4">
            {p.links.map((link, i) => (
              <ExternalLink
                key={link.href}
                href={link.href}
                className={buttonClasses(i === 0 ? "primary" : "secondary")}
                showIcon={false}
              >
                {link.label}
                <span className="sr-only"> for {p.title}</span>
              </ExternalLink>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      aria-labelledby={slug(project.title)}
      className="spotlight glass group flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1.5"
    >
      <div className="overflow-hidden border-b border-border">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          loading="lazy"
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h4 id={slug(project.title)} className="font-display text-xl leading-snug font-bold">
          {project.title}
        </h4>
        <p className="mt-1 font-mono text-xs text-muted">
          {project.year} · {project.role}
        </p>
        <p className="mt-4 text-sm leading-relaxed">{project.summary}</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent-2">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="mt-5">
          <TagList items={project.stack} label={`${project.title} technologies`} />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 font-mono text-sm">
          {project.links.map((link) => (
            <ExternalLink
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline"
            >
              {link.label}
              <span className="sr-only"> {project.title}</span>
            </ExternalLink>
          ))}
          {project.note && <p className="text-xs text-muted">{project.note}</p>}
        </div>
      </div>
    </article>
  );
}

function slug(text: string) {
  return `project-${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}
