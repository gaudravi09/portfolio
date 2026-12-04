import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Ravi Gaud | Full Stack Developer & Team Lead";
const description =
  "Full Stack Developer and Team Lead with 4+ years of experience building web, mobile, and AI applications with Angular, React, Next.js, Ionic, Node.js, Java Spring Boot, and Anthropic Claude.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Ravi Gaud", url: "https://github.com/gaudravi09" }],
  keywords: [
    "Ravi Gaud",
    "Full Stack Developer",
    "Team Lead",
    "Agentic AI",
    "Anthropic Claude",
    "Angular",
    "React",
    "Next.js",
    "Ionic",
    "Node.js",
    "Spring Boot",
  ],
  openGraph: { title, description, type: "profile", firstName: "Ravi", lastName: "Gaud" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6f0" },
    { media: "(prefers-color-scheme: dark)", color: "#15110e" },
  ],
};

// Runs while the HTML is parsed, so the saved theme (or else the system
// theme) is applied before the first paint and the page never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
