"use client";

/**
 * Inline script that runs during HTML parsing (before first paint) without React's
 * "Encountered a script tag" warning: executable on the server, inert text on the client.
 * See node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
