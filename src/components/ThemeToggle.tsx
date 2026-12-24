"use client";
import { useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  // Re-apply the theme on mount: in dev, React's Strict Mode remount clears the attribute
  // the inline script set on <html>. No-op in production.
  useLayoutEffect(() => {
    let t: string | null = null;
    try { t = localStorage.getItem("theme"); } catch {}
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    setDark(t === "dark");
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };
  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] transition-colors hover:bg-[var(--card)]">
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}
