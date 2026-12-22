import Section from "./Section";
import { MDiv, MLi, MP } from "./Motion";
import { process } from "@/data/resume";
import { fadeUp, lift } from "@/lib/motion";

export default function Process() {
  return (
    <Section id="process" title="How I test" className="bg-[var(--card)]">
      <MP {...fadeUp(1)} className="-mt-4 mb-10 max-w-[60ch] text-[var(--muted)]">A Shift-Left, risk-based approach: quality starts at the requirement, not at the end of the sprint.</MP>
      {/* Progress line that fills as you scroll past the steps */}
      <MDiv initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: 1.4, ease: "easeInOut" }}
        className="mb-6 hidden h-1 origin-left rounded-full bg-em lg:block" />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {process.map((p, i) => (
          <MLi key={p.step} {...fadeUp(i % 3)} {...lift}
            className="group relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-7">
            <span className="absolute -right-3 -top-6 text-[120px] font-extrabold leading-none text-[var(--accent)] opacity-10 transition-opacity group-hover:opacity-25">{i + 1}</span>
            <MDiv initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 + (i % 3) * 0.1 }}
              className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-em font-extrabold text-white">{i + 1}</MDiv>
            <h3 className="mb-2 text-xl font-bold">{p.step}</h3>
            <p className="text-[var(--muted)]">{p.text}</p>
          </MLi>
        ))}
      </ol>
    </Section>
  );
}
