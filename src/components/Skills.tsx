import Section from "./Section";
import { MDiv } from "./Motion";
import { skills } from "@/data/resume";
import { fadeUp, lift } from "@/lib/motion";

export default function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="Skills" title="My testing toolkit" lead="From manual exploratory passes to CI-driven automation suites.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => {
          const hi = i === 0 || i === 1;
          return (
            <MDiv key={s.title} {...fadeUp(i % 4)} {...lift}
              className={`elevate rounded-3xl border p-7 ${hi ? "border-em bg-em text-white" : "border-[var(--line)] bg-[var(--card)]"}`}>
              <h3 className="mb-4 text-xl font-bold">{s.title}</h3>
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
