import HeroIntro from "./HeroIntro";
import HeroVisual from "./HeroVisual";
import { toolbelt } from "@/data/resume";

export default function Hero() {
  return (
    <section id="top" className="-mt-19 pt-19">
      <div className="grid min-h-[calc(100svh-4.75rem)] md:grid-cols-[1.15fr_1fr]">
        <HeroIntro />
        <HeroVisual />
      </div>

      {/* Tool marquee */}
      <div className="marquee-wrap overflow-hidden border-y border-[var(--line)] py-5" aria-label="Tools I use">
        <div className="marquee flex w-max gap-10 text-lg font-bold text-[var(--muted)]">
          {[...toolbelt, ...toolbelt].map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap" aria-hidden={i >= toolbelt.length}>
              {t}<span className="h-2 w-2 rounded-full bg-em" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
