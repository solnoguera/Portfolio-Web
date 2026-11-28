import Image from "next/image";
import { profile } from "@/content/profile";
import { marquee } from "@/content/skills";
import { RotatingWords } from "../motion/RotatingWords";
import { ButtonLink } from "../ui/Button";
import { Icon } from "../ui/Icon";

const floatingChips = [
  { text: "USD 1B+/yr payments", className: "-left-6 top-10 sm:-left-12", delay: "0ms" },
  { text: "LLM features in prod", className: "-right-4 top-1/3 sm:-right-10", delay: "1200ms" },
  { text: "2,000+ agencies", className: "-left-2 bottom-12 sm:-left-8", delay: "2400ms" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="rise glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-xs text-muted">
            <span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-accent-2" />
            {profile.availability}
          </p>

          <h1 id="hero-title" className="mt-8 font-display font-bold tracking-tight">
            <span
              className="rise block text-6xl leading-[0.95] sm:text-8xl"
              style={{ "--delay": "100ms" } as React.CSSProperties}
            >
              Sol <span className="text-gradient">Noguera</span>
            </span>
            <span
              className="rise mt-5 block text-2xl font-semibold text-muted sm:text-4xl"
              style={{ "--delay": "220ms" } as React.CSSProperties}
            >
              {profile.role}
            </span>
          </h1>

          <p
            className="rise mt-6 text-xl font-medium sm:text-2xl"
            style={{ "--delay": "340ms" } as React.CSSProperties}
          >
            Building for <RotatingWords words={profile.rotatingDomains} />
          </p>

          <p
            className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted"
            style={{ "--delay": "460ms" } as React.CSSProperties}
          >
            {profile.tagline}
          </p>

          <div
            className="rise mt-10 flex flex-wrap items-center gap-4"
            style={{ "--delay": "580ms" } as React.CSSProperties}
          >
            <ButtonLink href="#experience">
              View experience
              <Icon name="arrowRight" size={16} />
            </ButtonLink>
            <ButtonLink href={profile.resumeHref} download variant="secondary">
              <Icon name="download" size={16} />
              Download CV <span className="sr-only">(PDF)</span>
            </ButtonLink>
            <ul className="flex items-center gap-1" aria-label="Social links">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-all hover:-translate-y-0.5 hover:text-accent"
                    {...(social.icon !== "mail" && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <Icon name={social.icon} size={22} />
                    <span className="sr-only">
                      {social.label}
                      {social.icon !== "mail" && " (opens in a new tab)"}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="rise relative mx-auto w-full max-w-[340px]"
          style={{ "--delay": "300ms" } as React.CSSProperties}
        >
          <div className="gradient-ring float rounded-[2.5rem] p-1.5">
            <div className="overflow-hidden rounded-[2.25rem] bg-surface">
              <Image
                src="/images/profile.webp"
                alt="Portrait of Sol Noguera"
                width={640}
                height={785}
                priority
                sizes="340px"
                className="w-full"
              />
            </div>
          </div>
          {floatingChips.map((chip) => (
            <p
              key={chip.text}
              aria-hidden="true"
              className={`float glass absolute whitespace-nowrap rounded-2xl px-4 py-2.5 font-mono text-xs font-semibold shadow-xl ${chip.className}`}
              style={{ "--delay": chip.delay } as React.CSSProperties}
            >
              <span className="mr-2 text-accent-2">▲</span>
              {chip.text}
            </p>
          ))}
        </div>
      </div>

      <div className="marquee mt-24 border-y border-border py-6" aria-hidden="true">
        <div className="marquee-track gap-12">
          {[...marquee, ...marquee].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-12 font-display text-2xl font-semibold whitespace-nowrap text-muted sm:text-3xl"
            >
              {tech}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
