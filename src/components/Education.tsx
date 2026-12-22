import { GraduationCap, Trophy, Award, Languages } from "lucide-react";
import Section from "./Section";
import { MDiv } from "./Motion";
import { achievements, education } from "@/data/resume";
import { fadeUp, lift } from "@/lib/motion";

const icons = [Trophy, Award, Languages];

export default function Education() {
  return (
    <Section id="education" index="03" eyebrow="Education" title="Education &amp; achievements">
      <div className="grid gap-4 md:grid-cols-2">
        <MDiv {...fadeUp()} className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-ink p-8 text-white md:row-span-3">
          <GraduationCap size={40} className="text-[#3ddc9a]" />
          <div>
            <p className="text-sm text-white/60">{education.period}</p>
            <h3 className="mt-2 text-[clamp(24px,3vw,32px)] font-extrabold leading-tight">{education.degree}</h3>
            <p className="mt-2 text-white/75">{education.school}</p>
          </div>
          <p className="text-[64px] font-extrabold leading-none text-[#3ddc9a]">{education.cgpa}<span className="text-xl text-white/60"> / 10 CGPA</span></p>
        </MDiv>
        {achievements.map((a, i) => {
          const Icon = icons[i];
          return (
            <MDiv key={a.title} {...fadeUp(i + 1)} {...lift} className="spot elevate flex gap-5 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6">
              <div className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-[var(--blush-bg)] text-[var(--blush-fg)]"><Icon size={22} /></div>
              <div><h3 className="text-lg font-bold">{a.title}</h3><p className="text-[15px] text-[var(--muted)]">{a.detail}</p></div>
            </MDiv>
          );
        })}
      </div>
    </Section>
  );
}
