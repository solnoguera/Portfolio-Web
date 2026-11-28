import { profile } from "@/content/profile";
import { Icon } from "../ui/Icon";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <div data-reveal="scale" className="gradient-ring rounded-[2.5rem]">
        <div className="grid gap-12 rounded-[2.5rem] bg-surface p-6 sm:p-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">05 · Contact</p>
            <h2 id="contact-title" className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Let&apos;s build <span className="text-gradient">something great</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-muted">
              I&apos;m available immediately for senior full stack roles, remote with US or EU teams. The fastest way to
              reach me is email.
            </p>
            <ul className="mt-8 space-y-2">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="group inline-flex min-h-11 items-center gap-3 font-mono text-sm transition-colors hover:text-accent"
                    {...(social.icon !== "mail" && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <span className="glass grid size-10 place-items-center rounded-xl transition-transform group-hover:-translate-y-0.5 group-hover:rotate-6">
                      <Icon name={social.icon} size={18} />
                    </span>
                    {social.icon === "mail" ? profile.email : social.href.replace(/^https:\/\/(www\.)?/, "")}
                    {social.icon !== "mail" && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
