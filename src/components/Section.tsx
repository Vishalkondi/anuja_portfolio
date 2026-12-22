import { MH2 } from "./Motion";
import { fadeUp } from "@/lib/motion";

export default function Section({ id, title, className = "", children }: { id: string; title: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <MH2 {...fadeUp()} className="mb-10 text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.05] tracking-tight">{title}</MH2>
        {children}
      </div>
    </section>
  );
}
