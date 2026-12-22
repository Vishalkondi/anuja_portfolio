"use client";
import { useEffect, useState } from "react";

/** Types and deletes each role in turn. Falls back to the first role without motion. */
export default function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = roles[i];
    const t = setTimeout(() => {
      if (!del && text === full) return setDel(true);
      if (del && text === "") { setDel(false); setI((i + 1) % roles.length); return; }
      setText(del ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, !del && text === full ? 1800 : del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, i, roles]);

  return (
    <span className="text-[var(--accent)]" aria-label={roles.join(", ")}>
      <span aria-hidden="true">{text}</span><span aria-hidden="true" className="caret ml-0.5 inline-block h-[1em] w-[3px] translate-y-[3px] bg-current" />
    </span>
  );
}
