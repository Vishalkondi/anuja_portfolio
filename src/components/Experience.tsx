import Section from "./Section";
import { MLi } from "./Motion";
import { experience } from "@/data/resume";
import { fadeUp } from "@/lib/motion";

export default function Experience() {
  return (
    <Section id="experience" index="02" eyebrow="Experience" title="Where I've shipped quality" className="bg-[var(--blush-bg)] text-[var(--blush-fg)]">
      <ol>
        {experience.map((j) => (
          <MLi key={j.company} {...fadeUp()} className="grid gap-4 border-t-2 border-current py-10 md:grid-cols-[280px_1fr] md:gap-14">
            <div className="self-start md:sticky md:top-28">
              {j.period.includes("Present") && (
                <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-em px-3 py-1 text-xs font-bold text-white">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />Current
                </span>
              )}
              <h3 className="text-[clamp(24px,3vw,32px)] font-extrabold leading-tight">{j.company}</h3>
              <p className="mt-2 text-[15px] opacity-80">{j.period}<br />{j.location}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {j.stack.map((t) => <span key={t} className="rounded-full border border-current/25 px-2.5 py-1 text-xs font-semibold">{t}</span>)}
              </div>
            </div>
            <div>
              <p className="mb-4 inline-block rounded-full bg-[var(--bg)] px-4 py-1.5 text-[15px] font-bold text-[var(--fg)]">{j.role}</p>
              <ul className="space-y-3">
                {j.points.map((p, i) => (
                  <MLi key={p} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }} className="flex gap-3">
                    <span className="mt-2.5 h-2 w-2 flex-none rounded-full bg-em" />{p}
                  </MLi>
                ))}
              </ul>
            </div>
          </MLi>
        ))}
      </ol>
    </Section>
  );
}
