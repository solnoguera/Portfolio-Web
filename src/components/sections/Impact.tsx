import { metrics } from "@/content/profile";
import { CountUp } from "../motion/CountUp";

export function Impact() {
  return (
    <section aria-labelledby="impact-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h2
        id="impact-title"
        data-reveal
        className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent"
      >
        Key results
      </h2>
      <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, i) => (
          <div
            key={metric.display}
            data-reveal
            style={{ "--delay": `${i * 110}ms` } as React.CSSProperties}
            className="spotlight glass flex flex-col-reverse justify-end gap-3 rounded-3xl p-6"
          >
            <dt className="text-sm leading-relaxed text-muted">
              {metric.label}
              <span className="mt-3 block font-mono text-xs text-accent-2">· {metric.source}</span>
            </dt>
            <dd className="font-display text-4xl font-bold tracking-tight whitespace-nowrap sm:text-5xl">
              <span className="text-gradient">
                {metric.value === null ? (
                  metric.display
                ) : (
                  <CountUp
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    display={metric.display}
                  />
                )}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
