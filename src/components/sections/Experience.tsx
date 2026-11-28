import { experience } from "@/content/experience";
import { SectionHeading } from "../ui/SectionHeading";
import { TagList } from "../ui/Tag";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32"
    >
      <SectionHeading
        id="experience-title"
        index="01"
        eyebrow="Experience"
        title="Where I've shipped"
        description="6+ years across Fintech & Payments, Multi-tenant SaaS, GovTech, HealthTech and Web3, where mistakes cost real money."
      />

      <div className="relative">
        {/* Rail + scroll-driven fill */}
        <div aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-border sm:left-[11px]">
          <div className="timeline-fill h-full w-full bg-[linear-gradient(180deg,var(--grad-from),var(--grad-via),var(--grad-to))]" />
        </div>

        <ol className="space-y-10">
          {experience.map((job, i) => (
            <li key={job.company} className="relative pl-10 sm:pl-16">
              <span
                aria-hidden="true"
                className="pulse-dot absolute top-8 left-0 size-4 rounded-full border-4 border-bg bg-accent sm:size-6"
                style={{ animationDelay: `${i * 600}ms` }}
              />
              <article
                aria-labelledby={`job-${job.company}`}
                data-reveal="left"
                className="spotlight glass rounded-3xl p-6 sm:p-8"
              >
                <header className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
                  <div>
                    <h3 id={`job-${job.company}`} className="font-display text-2xl font-bold">
                      {job.role} <span className="text-gradient">· {job.company}</span>
                    </h3>
                    <p className="mt-1 text-sm text-muted">{job.companyContext}</p>
                  </div>
                  <p className="shrink-0 font-mono text-sm text-muted">
                    {job.period} · {job.location}
                  </p>
                </header>
                <ul aria-label="Domains" className="mt-4 flex flex-wrap gap-2">
                  {job.domains.map((d) => (
                    <li
                      key={d}
                      className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 space-y-3 leading-relaxed">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-2" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TagList items={job.stack} label={`Technologies used at ${job.company}`} />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
