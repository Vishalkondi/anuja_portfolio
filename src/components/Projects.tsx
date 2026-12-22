import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { MArticle } from "./Motion";
import { projects } from "@/data/resume";
import { fadeUp } from "@/lib/motion";

export default function Projects() {
  return (
    <Section id="projects" title="My projects" className="bg-em text-white">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <MArticle key={p.title} {...fadeUp(i % 3)}
            whileHover={{ y: -10, rotate: i % 2 ? 0.6 : -0.6, boxShadow: "0 30px 60px -18px rgba(0,0,0,.5)" }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="group flex flex-col gap-4 rounded-3xl bg-[var(--bg)] p-7 text-[var(--fg)] shadow-[0_10px_40px_-12px_rgba(0,0,0,.35)]">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[var(--blush-bg)] px-3 py-1 text-sm font-medium text-[var(--blush-fg)]">{p.tag}</span>
              <ArrowUpRight size={22} className="text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
            </div>
            <h3 className="text-2xl font-extrabold leading-tight">{p.title}</h3>
            <p className="flex-1 text-[var(--muted)]">{p.description}</p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => <span key={t} className="rounded-full border border-[var(--line)] px-3 py-1 text-sm">{t}</span>)}
            </div>
          </MArticle>
        ))}
      </div>
    </Section>
  );
}
