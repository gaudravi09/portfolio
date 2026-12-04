import type { SidebarPortfolioTemplateProps } from "@/components/ui/sidebar-portfolio-template"

// Everything the page says, in one place. Edit this file to update the site.
export const resume: SidebarPortfolioTemplateProps = {
  name: "Ravi Gaud",
  role: "Full Stack Developer & Team Lead",
  bio: "4+ years building web, mobile, and AI applications. Grew from intern to team lead at DI Solutions.",
  details: [
    { icon: "pin", label: "Surat, Gujarat, India" },
    { icon: "briefcase", label: "4+ years experience" },
    { icon: "spark", label: "Agentic AI & LLM applications" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/gaudravi09", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/gaudravi09", icon: "github" },
    { label: "Stack Overflow", href: "https://stackoverflow.com/users/gaudravi09", icon: "stackoverflow" },
  ],
  email: "gaudravi09@gmail.com",
  cvUrl: "/Ravi_Gaud_Resume.pdf",

  headline: "Full Stack Developer & Team Lead",
  tagline:
    "Full stack development, agentic AI and LLMs, cross-platform mobile apps, REST APIs, CI/CD, and team leadership.",
  heroQuips: ["prompt size −90%", "~80 tools, one router", "golden cases passing", "CI is green", "merged to main", "shipped ✓"],

  about: [
    "I'm a Full Stack Developer and Team Lead with 4+ years of experience building web, mobile, and AI applications using Angular, Next.js, React, Ionic, Node.js, Express.js, NestJS, Java Spring Boot, and MySQL.",
    "I grew from intern to team lead at DI Solutions and currently lead development of an agentic AI scheduling assistant on Anthropic Claude with about 80 function-calling tools and LLM evaluation, cutting prompt size by up to 90%.",
    "I've also built Stripe subscription payments, OAuth calendar integrations, and POS hardware integrations, with CI/CD on GitHub Actions and unit testing across projects.",
  ],
  // Each of these matches a tag on one or more roles below, so clicking it
  // lights those roles up in the timeline.
  keySkills: [
    "Anthropic Claude",
    "TypeScript",
    "Angular",
    "Ionic",
    "React",
    "Node.js",
    "Spring Boot",
    "MySQL",
    "Firebase",
    "REST APIs",
  ],

  experience: [
    {
      company: "DI Solutions",
      logo: { color: "#3450f0", text: "DI" },
      roles: [
        {
          title: "Team Lead & Full Stack AI Developer",
          client: { name: "ByDesign", href: "https://bydesign.io" },
          start: "Mar 2026",
          end: "Present",
          summary:
            "Lead a 4-person engineering team building ByDesign, an AI planner used by 40,000+ users that combines tasks, calendar, notes, habits, and goals across web, iOS, Android, Mac, and Windows. Own technical direction, code reviews, and delivery for the AI stack and backend.",
          highlights: [
            "Built an agentic AI scheduling assistant on Claude (Anthropic API and AWS Bedrock) that turns plain-language requests into draft schedules users can review and undo, using a Sonnet planner, a Haiku manager, and about 80 function-calling tools.",
            "Cut prompt size by up to 90% with a lightweight tool router and skill rulebooks that load only when a request needs them.",
            "Designed a solve-and-verify engine that places tasks to the exact minute, catches conflicts, and retries the model when its output fails checks, plus a memory pipeline that turns learned user habits into rules the engine enforces.",
            "Built Model Context Protocol (MCP) servers that connect ByDesign to Claude and ChatGPT, letting users manage their tasks and calendar from either assistant.",
            "Moved the AI backend from Firebase Cloud Functions to a standalone Express/TypeScript server with auth, session locks, idempotent replay, per-request model switching, AI credit metering, and MCP quotas.",
            "Shipped AI goal planning, which breaks a goal into ranked tasks after a short intake, and real-time voice input with ElevenLabs streaming speech-to-text.",
            "Set the team standard for LLM evaluation, observability, and cost tracking with LangSmith tracing, a golden-case regression suite, and prompt-token monitoring.",
            "Integrated Google Calendar and Apple Calendar (two-way sync), Outlook (one-way sync), Gmail, and Edlink (LMS) into one task and calendar model.",
          ],
          skills: [
            "React",
            "TypeScript",
            "Node.js",
            "Express.js",
            "Firebase",
            "Anthropic Claude",
            "AWS Bedrock",
            "MCP",
            "LangSmith",
          ],
        },
        {
          title: "Team Lead & Full Stack Developer",
          client: { name: "GetNetworked", href: "https://getnetworked.com" },
          start: "May 2025",
          end: "Mar 2026",
          summary:
            "Led a 3-person team building GetNetworked, an AI-powered event and networking platform with 8,000+ users that helps hosts create, manage, and grow communities on web, iOS, and Android. Migrated the platform from React and Firebase to Angular, Ionic, Capacitor, Node.js, and MySQL, and owned frontend, backend, payments, and admin systems.",
          highlights: [
            "Built an agentic natural-language user search on Claude that uses tool calling to query the backend API, letting users find people by connections, events attended, interests, host activity, and gamification points.",
            "Created one-click AI attendee matching for event hosts and co-hosts, forming three-person networking groups of the host and two best-matched attendees based on questionnaire responses and profile interests.",
            "Designed REST APIs and backend services in Node.js and MySQL, using queues and asynchronous processing for event, networking, and payment flows.",
            "Developed Android and iOS apps with Ionic, Angular, and Capacitor, plus an Angular and PrimeNG admin dashboard for users, events, hosts, attendees, and subscriptions.",
            "Integrated Stripe ticketing and subscription billing, processing 5,000+ tickets across 800+ events and 50+ platform subscriptions, with webhooks for refunds, attendee fund holding, and host payouts.",
            "Launched user profile subscriptions, letting users create their own paid plans that other users can subscribe to.",
            "Added Google, Microsoft, and Zoom OAuth for calendar sync and virtual event creation.",
            "Set up CI/CD pipelines with GitHub Actions for development and production deployments, and wrote unit tests to catch regressions before release.",
          ],
          skills: [
            "Angular",
            "Ionic",
            "Capacitor",
            "TypeScript",
            "Node.js",
            "MySQL",
            "Anthropic Claude",
            "Stripe",
            "GitHub Actions",
          ],
        },
        {
          title: "Software Developer",
          client: { name: "Basil POS", href: "https://posbasil.com" },
          start: "Oct 2023",
          end: "May 2025",
          summary:
            "Developed backend services for Basil POS, a restaurant point-of-sale platform used by 200+ restaurants, as part of a 3-person backend team working in Agile sprints with ClickUp. Focused on order and payment APIs, payment terminal integrations, and receipt printing.",
          highlights: [
            "Built and maintained 40+ RESTful APIs in Java with Spring Boot, Spring MVC, and Spring Data JPA for core POS order and payment workflows.",
            "Implemented business logic, request validation, and exception handling, and designed MySQL data models with JPA and Hibernate entity relationships.",
            "Integrated Dejavoo and Valor payment terminals so restaurants could take card payments directly through the POS.",
            "Built receipt printing for orders and payments, connecting the POS backend to restaurant printers.",
            "Debugged API and terminal integration issues across the backend, improving system reliability and performance.",
          ],
          skills: ["Java", "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "MySQL", "REST APIs"],
        },
        {
          title: "Software Developer",
          client: { name: "Rewaa", href: "https://rewaa.com" },
          start: "Oct 2022",
          end: "Oct 2023",
          summary:
            "Built features for the Android and iOS POS app of Rewaa, a Saudi POS, accounting, and inventory platform used by 23,000+ businesses, as part of a 15+ person Agile team working with QA through Jira.",
          highlights: [
            "Developed POS workflows in Angular, Ionic, and TypeScript and connected them to backend REST APIs for a production mobile app on Android and iOS.",
            "Integrated barcode scanning, Bluetooth device connectivity, and receipt printing so cashiers could run sales with standard POS hardware.",
            "Built offline mode with IndexedDB and NGXS state management, keeping the app usable for cashiers when the internet connection drops.",
          ],
          skills: ["Angular", "Ionic", "TypeScript", "NGXS", "IndexedDB", "REST APIs"],
        },
        {
          title: "Software Developer Intern",
          start: "Jul 2022",
          end: "Oct 2022",
          summary:
            "Started at DI Solutions as an intern building cross-platform web and mobile apps with Angular and Ionic, using Firebase as the backend.",
          highlights: [
            "Built app features in Angular, Ionic, and TypeScript, including sign-in flows and data screens connected to Firebase.",
            "Set up Firebase Authentication, Firestore, Realtime Database, Storage, Hosting, and Cloud Functions as the app backend.",
          ],
          skills: ["Angular", "Ionic", "TypeScript", "Firebase"],
        },
      ],
    },
  ],

  projects: [
    {
      name: "Capacitor Offline Speech Recognition Plugin",
      kind: "Open Source",
      logo: { color: "#7b2fe0", glyph: "cube" },
      links: [
        { label: "GitHub", href: "https://github.com/gaudravi09/capacitor-offline-speech-recognition" },
        { label: "npm", href: "https://www.npmjs.com/package/capacitor-offline-speech-recognition" },
      ],
      highlights: [
        "Built and published an open-source Capacitor plugin on npm that adds offline, on-device speech-to-text to Ionic apps on Android and iOS using the Vosk speech recognition engine, now at 250+ weekly downloads with a peak of 2,000+.",
        "Wrote the native Android layer in Java and the iOS layer in Swift, working directly with the Vosk team to integrate their offline models, and exposed both through a single TypeScript API.",
        "Built an offline voice app for a DI Solutions client with the plugin and the official Capacitor Text-to-Speech plugin, delivering the project in 2 weeks.",
      ],
      tech: ["Capacitor", "Ionic", "Angular", "TypeScript", "Java", "Swift", "Vosk"],
    },
  ],

  education: [
    {
      school: "SDJ International College, Veer Narmad South Gujarat University (VNSGU), Surat",
      degree: "Bachelor of Computer Applications (BCA)",
      start: "2019",
      end: "2022",
      logo: { color: "#1f7a5a", glyph: "cap" },
    },
  ],

  skills: [
    { name: "Languages", items: ["TypeScript", "JavaScript", "Java", "SQL", "HTML", "CSS"] },
    { name: "Frontend & Mobile", items: ["Angular", "React", "Next.js", "Ionic", "Capacitor", "NGXS", "PrimeNG"] },
    {
      name: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "NestJS",
        "Spring Boot",
        "Spring MVC",
        "Spring Data JPA",
        "Hibernate",
        "REST APIs",
        "JWT",
      ],
    },
    {
      name: "AI & LLM",
      items: [
        "Anthropic Claude API",
        "AWS Bedrock",
        "Agentic AI",
        "Tool Calling",
        "MCP",
        "LangSmith",
        "LLM Evaluation",
        "Prompt Engineering",
      ],
    },
    {
      name: "Databases",
      items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase Firestore", "Firebase Realtime Database", "IndexedDB"],
    },
    {
      name: "Cloud & DevOps",
      items: [
        "Firebase (Auth, Cloud Functions, Hosting, Storage)",
        "GitHub Actions",
        "CI/CD",
        "Git",
        "GitHub",
        "Linux",
      ],
    },
    {
      name: "Integrations",
      items: [
        "Stripe (Payments, Subscriptions, Webhooks)",
        "OAuth (Google, Microsoft, Zoom)",
        "Google Calendar API",
        "ElevenLabs",
        "Vosk",
      ],
    },
    { name: "Practices", items: ["Agile", "Code Review", "Unit Testing", "MVVM", "Jira", "ClickUp"] },
  ],

  contactTitle: "Let's build something good",
  contactText:
    "Have a product to build, a team that needs a lead, or an AI feature to ship? My inbox is open.",
  timeZone: "Asia/Kolkata",
  city: "Surat",
}
