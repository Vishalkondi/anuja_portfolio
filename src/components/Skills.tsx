import { Bot, ChartColumn, Code, Database, MousePointerClick, Sparkles, Workflow, Wrench, type LucideIcon } from "lucide-react";
import Section from "./Section";
import { MDiv } from "./Motion";
import { skills } from "@/data/resume";
import { fadeUp, lift } from "@/lib/motion";

const icons: Record<string, LucideIcon> = {
  "Automation testing": Bot,
  "AI & MCP": Sparkles,
  "Manual testing": MousePointerClick,
  "API & database": Database,
  "CI/CD & DevOps": Workflow,
  "Reporting & observability": ChartColumn,
  Languages: Code,
  "Tools & process": Wrench,
};

export default function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="Skills" title="My testing toolkit" lead="From manual exploratory passes to CI-driven automation suites.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => {
          const hi = i === 0 || i === 1;
          const Icon = icons[s.title] ?? Wrench;
          return (
            <MDiv key={s.title} {...fadeUp(i % 4)} {...lift}
              className={`spot elevate rounded-3xl border p-7 ${hi ? "border-em bg-em text-white" : "border-[var(--line)] bg-[var(--card)]"}`}>
              <div className="mb-4 flex items-center gap-3">
                <span className={`grid h-10 w-10 flex-none place-items-center rounded-xl ${hi ? "bg-white/15" : "bg-[var(--blush-bg)] text-[var(--blush-fg)]"}`}><Icon size={20} /></span>
                <h3 className="text-lg font-bold leading-tight">{s.title}</h3>
              </div>
              <MDiv className="flex flex-wrap gap-2" initial="hidden" whileInView="show" viewport={{ once: true }}
                variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } } }}>
                {s.items.map((it) => (
                  <MDiv key={it} variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}
                    className={`rounded-full px-3 py-1.5 text-sm ${hi ? "border border-white/40 bg-white/15" : "border border-[var(--line)] bg-[var(--bg)]"}`}>{it}</MDiv>
                ))}
              </MDiv>
            </MDiv>
          );
        })}
      </div>
    </Section>
  );
}
