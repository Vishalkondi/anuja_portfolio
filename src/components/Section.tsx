import { MDiv, MH2, MP } from "./Motion";
import { fadeUp } from "@/lib/motion";

type Props = {
  id: string;
  title: string;
  index?: string;
  eyebrow?: string;
  lead?: string;
  className?: string;
  children: React.ReactNode;
};

export default function Section({ id, title, index, eyebrow, lead, className = "", children }: Props) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <header className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            {(index || eyebrow) && (
              <MDiv {...fadeUp()} className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] opacity-70">
                {index && <span className="tabular-nums">{index}</span>}
                <span className="h-px w-10 bg-current" />
                {eyebrow && <span>{eyebrow}</span>}
              </MDiv>
            )}
            <MH2 {...fadeUp(1)} className="text-[clamp(34px,5.4vw,60px)] font-extrabold leading-[1.02] tracking-tight">{title}</MH2>
          </div>
          {lead && <MP {...fadeUp(2)} className="max-w-[42ch] opacity-75 md:text-right">{lead}</MP>}
        </header>
        {children}
      </div>
    </section>
  );
}
