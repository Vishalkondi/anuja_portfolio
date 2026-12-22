import Section from "./Section";
import Counter from "./Counter";
import { MDiv, MP } from "./Motion";
import { about, stats } from "@/data/resume";
import { fadeUp, lift } from "@/lib/motion";

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="Quality is a habit, not a phase">
      <div className="grid items-start gap-12 md:grid-cols-[1.4fr_1fr] md:gap-20">
        <div className="space-y-5">
          {about.map((p, i) => <MP key={i} {...fadeUp(i)} className="max-w-[62ch]">{p}</MP>)}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {stats.map((s, i) => (
            <MDiv key={s.label} {...fadeUp(i)} {...lift} className="elevate rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6">
              <b className="block text-[clamp(32px,4vw,46px)] font-extrabold leading-none text-[var(--accent)]">
                <Counter value={s.value} decimals={s.decimals} prefix={"prefix" in s ? s.prefix : ""} suffix={s.suffix} />
              </b>
              <span className="mt-2 block text-sm text-[var(--muted)]">{s.label}</span>
            </MDiv>
          ))}
        </div>
      </div>
    </Section>
  );
}
