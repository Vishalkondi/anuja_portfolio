"use client";
import { motion } from "motion/react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import RoleRotator from "./RoleRotator";
import { profile } from "@/data/resume";
import { ease } from "@/lib/motion";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } };

export default function HeroIntro() {
  return (
    <motion.div variants={container} initial="hidden" animate="show"
      className="dots relative flex flex-col justify-center gap-6 px-4 py-14 sm:px-8 md:py-20 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">
      <motion.span variants={item} className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line)] px-4 py-1.5 text-sm font-medium">
        <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-60" /><span className="relative h-2.5 w-2.5 rounded-full bg-em" /></span>
        Open to QA &amp; SDET roles
      </motion.span>
      <h1 className="text-[clamp(48px,8vw,96px)] font-extrabold leading-[0.98] tracking-tight">
        <motion.span variants={item} className="mb-2 block text-[0.4em] font-medium tracking-normal text-[var(--muted)]">Hi, I&apos;m</motion.span>
        {/* Name rises in word by word */}
        {profile.name.split(" ").map((w, i, all) => {
          const last = i === all.length - 1;
          return (
            <span key={w} className={`relative inline-block align-bottom ${last ? "" : "overflow-hidden"} pb-1`}>
              <span className="inline-block overflow-hidden align-bottom">
                <motion.span className={`inline-block pr-[0.25em] ${last ? "text-[var(--accent)]" : ""}`} variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.8, ease } } }}>{w}</motion.span>
              </span>
              {last && (
                <svg aria-hidden="true" viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1 left-0 h-[0.18em] w-[calc(100%-0.25em)] text-blush">
                  <motion.path d="M4 16 C 60 4, 120 4, 170 12 S 260 22, 296 8" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.9, ease }} />
                </svg>
              )}
            </span>
          );
        })}
      </h1>
      <motion.p variants={item} className="min-h-[1.5em] text-[clamp(20px,2.4vw,28px)] font-bold">I&apos;m a <RoleRotator roles={profile.roles} /></motion.p>
      <motion.p variants={item} className="max-w-[34em] text-[var(--muted)]">{profile.intro}</motion.p>
      <motion.p variants={item} className="flex items-center gap-1.5 text-sm text-[var(--muted)]"><MapPin size={16} /> {profile.location}</motion.p>
      <motion.div variants={item} className="mt-2 flex flex-wrap gap-3">
        <motion.a href="#projects" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-em px-7 font-bold text-white shadow-[0_10px_30px_-10px_rgba(0,168,107,.7)]">
          See my work <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </motion.a>
        <motion.a href={profile.resume} download whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[var(--fg)] px-7 font-bold transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]">
          <Download size={18} /> Download CV
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
