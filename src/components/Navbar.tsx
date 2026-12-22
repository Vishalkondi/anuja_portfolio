"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { nav, profile } from "@/data/resume";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  // Hide the bar when scrolling down, bring it back when scrolling up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 10);
    setHidden(y > prev && y > 300 && !open);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => { const el = document.querySelector(n.href); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <motion.header animate={{ y: hidden ? "-100%" : 0 }} transition={{ duration: 0.3, ease: "easeOut" }}
      className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <div className={`mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-full border pl-2.5 pr-2.5 transition-[background-color,border-color,box-shadow] duration-300 ${scrolled || open ? "elevate border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-xl" : "border-transparent"}`}>
        <motion.a href="#top" aria-label="Back to top" whileHover={{ rotate: -10, scale: 1.08 }} whileTap={{ scale: 0.92 }}
          className="grid h-11 w-11 place-items-center rounded-full bg-em font-extrabold text-white">
          {profile.initials}
        </motion.a>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="relative rounded-full px-3.5 py-2.5 text-[15px] font-medium">
              {active === n.href && (
                <motion.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[var(--blush-bg)]" />
              )}
              <span className={`relative ${active === n.href ? "text-[var(--blush-fg)]" : ""}`}>{n.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <motion.a href={profile.resume} download whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}
            className="hidden items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-[15px] font-bold text-[var(--bg)] sm:inline-flex">
            <Download size={16} /> Resume
          </motion.a>
          <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] lg:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={open ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            className="elevate mx-auto mt-2 max-w-[1240px] overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg)] px-5 lg:hidden">
            <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }} className="pb-5 pt-1">
              {nav.map((n) => (
                <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)}
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                  className="block border-b border-[var(--line)] py-3.5 text-lg font-bold">
                  {n.label}
                </motion.a>
              ))}
              <motion.a href={profile.resume} download variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-em py-3.5 font-bold text-white">
                <Download size={18} /> Download resume
              </motion.a>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
