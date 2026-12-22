"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile } from "@/data/resume";
import { ease } from "@/lib/motion";

const tests = [
  "login › valid credentials",
  "payments › link debit card",
  "transfer › insufficient balance",
  "api › GET /transactions 200",
  "portal › data sync check",
];

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  // Parallax: as the hero scrolls away, layers move at different speeds.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <div ref={ref} className="relative flex min-h-[480px] items-end justify-center overflow-hidden bg-em px-6 pt-16">
      <motion.div style={{ y: blobY }} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease }}
        className="absolute -bottom-1/3 -right-[15%] h-[75%] w-[95%] rounded-full bg-blush" />
      <motion.div style={{ rotate: ringRotate }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 120, delay: 0.4 }}
        className="absolute left-[8%] top-[12%] h-24 w-24 rounded-full border-[14px] border-dashed border-white/30" />

      <motion.div style={{ y: photoY }} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease, delay: 0.2 }}
        className="relative w-[min(430px,100%)]">
        <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={799} height={1066} priority
          className="aspect-[3/4] w-full rounded-t-[220px] object-cover object-[center_30%]" />
      </motion.div>

      {/* QA signature: a live-looking test run. Drag it around. */}
      <motion.div drag dragConstraints={ref} dragElastic={0.15} whileDrag={{ scale: 1.04, cursor: "grabbing" }}
        initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
        transition={{ opacity: { delay: 0.5 }, x: { delay: 0.5, type: "spring", stiffness: 120 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-6 left-4 w-[230px] cursor-grab touch-none rounded-2xl bg-ink p-3 font-mono text-[11px] leading-[18px] text-white shadow-2xl sm:left-6 sm:w-[min(300px,calc(100%-2rem))] sm:p-4 sm:text-[13px] sm:leading-6"
        aria-label="Sample automated test run, all 5 tests passing">
        <div className="mb-2 flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" /></div>
        <div className="text-white/60">$ npx playwright test</div>
        {tests.map((t, i) => (
          <motion.div key={t} className="truncate" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.35 }}>
            <motion.span className="inline-block text-[#3ddc9a]" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.1 + i * 0.35, type: "spring", stiffness: 400 }}>✓</motion.span> {t}
          </motion.div>
        ))}
        <motion.div className="mt-1 font-bold text-[#3ddc9a]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 + tests.length * 0.35 }}>
          5 passed
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: -20, rotate: -6 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.7, type: "spring", stiffness: 160, damping: 14 }}
        className="absolute right-4 top-6 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl sm:right-6">
        <b className="block text-2xl leading-none text-em-deep">2+ yrs</b>
        <span className="text-sm">in software testing</span>
      </motion.div>
    </div>
  );
}
