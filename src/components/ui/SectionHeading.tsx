interface SectionHeadingProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ id, index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div data-reveal className="mb-14 max-w-3xl">
      <p className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">
        <span aria-hidden="true">{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-[linear-gradient(90deg,var(--accent),transparent)]" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-muted">{description}</p>}
    </div>
  );
}
