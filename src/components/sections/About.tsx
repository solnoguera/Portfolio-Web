import { education, languages, profile } from "@/content/profile";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading id="about-title" index="04" eyebrow="About" title="Ownership, end to end" />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6 text-lg leading-relaxed">
          {profile.summary.map((paragraph, i) => (
            <p key={i} data-reveal style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-5">
          <div data-reveal="scale" className="spotlight glass rounded-3xl p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">Education</h3>
            <ul className="mt-5 space-y-5">
              {education.map((e) => (
                <li key={e.institution}>
                  <p className="font-display font-bold">{e.credential}</p>
                  <p className="text-sm text-muted">
                    {e.institution} · <span className="font-mono">{e.period}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div
            data-reveal="scale"
            style={{ "--delay": "120ms" } as React.CSSProperties}
            className="spotlight glass rounded-3xl p-6"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">Languages</h3>
            <ul className="mt-5 space-y-4">
              {languages.map((l) => (
                <li key={l.name}>
                  <p className="font-display font-bold">{l.name}</p>
                  <p className="text-sm text-muted">{l.level}</p>
                </li>
              ))}
            </ul>
          </div>
          <div
            data-reveal="scale"
            style={{ "--delay": "240ms" } as React.CSSProperties}
            className="spotlight glass rounded-3xl p-6"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">Based in</h3>
            <p className="mt-4 font-display font-bold">{profile.location}</p>
            <p className="text-sm text-muted">{profile.availability}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
