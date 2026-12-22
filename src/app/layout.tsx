import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import { profile } from "@/data/resume";
import Providers from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} — QA Engineer & SDET`,
  description: `${profile.name} — QA Engineer & SDET with 2+ years in web, mobile and API testing. Playwright, Selenium, Postman, Jenkins, Bitbucket Pipelines, AI & MCP-assisted testing. Based in ${profile.location}.`,
  keywords: ["QA Engineer", "SDET", "Test Automation", "Playwright", "Selenium", "API Testing", "CI/CD", "Jenkins", "MCP", "AI Testing", "Pune"],
  openGraph: {
    title: `${profile.name} — QA Engineer & SDET`,
    description: profile.intro,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${profile.name} — QA Engineer & SDET` },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#04140d" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-[17px] leading-relaxed antialiased"><Providers>{children}</Providers></body>
    </html>
  );
}
