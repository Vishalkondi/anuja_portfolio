import { Download, Mail, Phone } from "lucide-react";
import CopyEmail from "./CopyEmail";
import { MA, MDiv, MH2, MP } from "./Motion";
import { fadeUp } from "@/lib/motion";
import { LinkedinIcon as Linkedin, GithubIcon as Github } from "./BrandIcons";
import { nav, profile } from "@/data/resume";
import { ArrowUp } from "lucide-react";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}`, Icon: Phone },
  { label: "LinkedIn", value: "anuja-mushan", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "AnujaMushan", href: profile.github, Icon: Github },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-em/35 blur-[120px]" />
        <div aria-hidden="true" className="dots-light pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1240px] px-4 text-center sm:px-8">
          <MP {...fadeUp()} className="mb-5 flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-[#3ddc9a]"><span className="tabular-nums">07</span><span className="h-px w-10 bg-current" /><span>Contact</span></MP>
          <MH2 {...fadeUp(1)} className="mx-auto max-w-[14ch] text-[clamp(40px,7vw,80px)] font-extrabold leading-[1.02] tracking-tight">Let&apos;s build something reliable</MH2>
          <MP {...fadeUp(2)} className="mx-auto mt-6 max-w-[40em] text-white/70">Open to QA Engineer and SDET roles. If you need someone who catches the bug before your users do, let&apos;s talk.</MP>
          <MDiv {...fadeUp(3)} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={profile.resume} download className="inline-flex min-h-12 items-center gap-2 rounded-full bg-em px-7 font-bold text-white shadow-[0_10px_30px_-10px_rgba(0,168,107,.8)] transition-transform hover:-translate-y-0.5"><Download size={18} /> Download resume</a>
            <CopyEmail email={profile.email} />
          </MDiv>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(({ label, value, href, Icon }, i) => (
              <MA key={label} {...fadeUp(i)} whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-em hover:bg-em">
                <Icon size={26} className="text-[#3ddc9a] transition-colors group-hover:text-white" />
                <span className="font-bold">{label}</span>
                <span className="break-all text-sm text-white/60 group-hover:text-white/90">{value}</span>
              </MA>
            ))}
          </div>
        </div>
      </section>
      <footer className="border-t border-white/10 bg-ink text-sm text-white/60">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-em font-extrabold text-white">{profile.initials}</span>
            <div>
              <p className="font-bold text-white">{profile.name}</p>
              <p>{profile.role}</p>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {nav.map((n) => <a key={n.href} href={n.href} className="transition-colors hover:text-white">{n.label}</a>)}
          </nav>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-8">
            <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
            <span className="flex items-center gap-4">
              <a className="hover:text-white" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="hover:text-white" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="#top" className="inline-flex items-center gap-1 hover:text-white">Top <ArrowUp size={14} /></a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
