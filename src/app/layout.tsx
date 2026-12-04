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
  themeColor: "#faf6f0",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
