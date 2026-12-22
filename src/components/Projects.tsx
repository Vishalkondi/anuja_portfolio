import Section from "./Section";
import { MArticle } from "./Motion";
import { projects } from "@/data/resume";
import { fadeUp } from "@/lib/motion";

export default function Projects() {
  return (
    <Section id="projects" index="06" eyebrow="Work" title="Products I've tested" lead="Real-world apps across E-commerce, FinTech, real estate and construction, plus the automation, CI/CD and AI tooling behind them." className="bg-em text-white">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const featured = i === 0;
          return (
            <MArticle key={p.title} {...fadeUp(i % 3)}
              whileHover={{ y: -8, boxShadow: "0 30px 60px -18px rgba(0,0,0,.45)" }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className={`spot group relative flex flex-col gap-4 overflow-hidden rounded-3xl p-7 shadow-[0_10px_40px_-12px_rgba(0,0,0,.35)] ${
                featured ? "bg-ink text-white md:col-span-2 lg:row-span-2 lg:p-10" : "bg-[var(--bg)] text-[var(--fg)]"
              }`}>
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${featured ? "bg-em text-white" : "bg-[var(--blush-bg)] text-[var(--blush-fg)]"}`}>{p.tag}</span>
                <span className={`font-mono text-sm tabular-nums ${featured ? "text-white/50" : "text-[var(--muted)]"}`}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              {featured && <div className="dots-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />}
              <h3 className={`relative font-extrabold leading-tight ${featured ? "mt-auto text-[clamp(28px,3.6vw,44px)]" : "text-2xl"}`}>{p.title}</h3>
              <p className={`relative ${featured ? "max-w-[46ch] text-lg text-white/75" : "flex-1 text-[var(--muted)]"}`}>{p.description}</p>
              <div className="relative flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className={`rounded-full border px-3 py-1 text-sm ${featured ? "border-white/20 bg-white/5" : "border-[var(--line)]"}`}>{t}</span>
                ))}
              </div>
            </MArticle>
          );
        })}
      </div>
    </Section>
  );
}
