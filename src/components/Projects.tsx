import { Check } from "lucide-react";
import Section from "./Section";
import { MArticle, MDiv } from "./Motion";
import { projects } from "@/data/resume";
import { fadeUp } from "@/lib/motion";

const stlc = ["Requirements", "Test planning", "Test design", "Framework", "CI execution", "Reporting"];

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
              {featured && (
                <div className="relative mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 font-mono text-[13px]">
                  <div className="mb-4 flex items-center justify-between text-white/50">
                    <span>pipeline › full STLC</span>
                    <span className="text-[#3ddc9a]">● passing</span>
                  </div>
                  <MDiv className="grid grid-cols-2 gap-2 sm:grid-cols-3" initial="hidden" whileInView="show" viewport={{ once: true }}
                    variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}>
                    {stlc.map((s, n) => (
                      <MDiv key={s} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                        className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2.5">
                        <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-em"><Check size={12} strokeWidth={3} /></span>
                        <span className="truncate"><span className="text-white/40">{n + 1}.</span> {s}</span>
                      </MDiv>
                    ))}
                  </MDiv>
                </div>
              )}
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
