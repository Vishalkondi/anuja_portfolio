"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={async () => { try { await navigator.clipboard.writeText(email); setOk(true); setTimeout(() => setOk(false), 2000); } catch {} }}
      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-6 font-bold transition-colors hover:border-em hover:bg-em">
      {ok ? <Check size={18} /> : <Copy size={18} />} {ok ? "Copied!" : "Copy email"}
    </button>
  );
}
