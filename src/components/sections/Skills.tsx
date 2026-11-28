import { skills } from "@/content/skills";
import { SectionHeading } from "../ui/SectionHeading";
import { TagList } from "../ui/Tag";

/** Wider tiles for the longest groups so the bento grid stays balanced. */
const wide = new Set(["Frontend", "Backend", "Cloud & DevOps"]);

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        id="skills-title"
        index="03"
        eyebrow="Skills"
        title="My toolbox"
        description="Core stack: TypeScript, React, Node.js and NestJS, with AI tools in the daily workflow."
      />
      <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <div
            key={group.category}
            data-reveal
            style={{ "--delay": `${(i % 3) * 100}ms` } as React.CSSProperties}
            className={`spotlight glass rounded-3xl p-6 ${wide.has(group.category) ? "lg:col-span-2" : ""}`}
          >
            <dt className="flex items-center gap-3 font-display text-lg font-bold">
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--grad-from),var(--grad-to))] font-mono text-xs text-on-accent"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {group.category}
            </dt>
            <dd className="mt-4">
              <TagList items={group.items} label={group.category} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
