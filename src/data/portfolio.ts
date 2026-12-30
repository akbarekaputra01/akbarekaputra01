export type ProjectCategory =
  | "All"
  | "AI & ML"
  | "Full-Stack Web"
  | "Mobile Apps"
  | "IoT & Hardware";

export type ProjectVisualKind =
  | "architecture-rag"
  | "architecture-iot"
  | "ui-rabkaera"
  | "ui-nostressia"
  | "ui-aldes"
  | "ui-hmda"
  | "image";

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  featured?: boolean;
  visualKind: ProjectVisualKind;
  imagePath?: string;
  imageAlt?: string;
  highlight?: string;
}

export const profile = {
  name: "Akbar Eka Putra",
  handle: "akbarekaputra01",
  role: "Founder & Software Engineer",
  company: "Rabkaera",
  companyUrl: "https://rabkaera.vercel.app",
  companyGitHub: "https://github.com/rabkaera-hq",
  location: "Bekasi, Indonesia",
  email: "akbarekaputra01@gmail.com",
  github: "https://github.com/akbarekaputra01",
  linkedin: "https://www.linkedin.com/in/akbar-eka-putra-82a468243/",
  instagram: "https://www.instagram.com/akbarekaputra01/",
  portfolioUrl: "https://akbarekaputra01.vercel.app",
  tagline:
    "I design and engineer practical software systems across Applied AI, Full-Stack Web, Mobile Apps, and IoT.",
  quote: "Dare to be different",
  latinPrinciple: "Plenus venter non studet libenter",
  latinMeaning: "A full belly does not like studying",
  funFact:
    "My human memory has terrible RAM, which is probably why I ended up building RAG systems.",
};

export const projectCategories: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Full-Stack Web",
  "Mobile Apps",
  "IoT & Hardware",
];

// 2 Featured Spotlights + 9 Grid Projects (exact 3x3 on desktop when "All" is selected)
export const projects: ProjectItem[] = [
  {
    id: "rabkaera-ai-agent-assist",
    title: "Rabkaera AI Agent Assist",
    year: "2026",
    category: "AI & ML",
    summary:
      "Multi-channel RAG customer support co-pilot with local PII masking, Human-in-the-Loop reply drafts, Chrome Side Panel, and live omnichannel inbox for WhatsApp, Instagram DM, and Gmail.",
    tags: ["Python", "FastAPI", "ChromaDB", "Gemini API", "Chrome MV3"],
    repoUrl: "https://github.com/akbarekaputra01/rabkaera-ai-agent-assist",
    liveUrl: "https://rabkaera.vercel.app",
    liveLabel: "Overview",
    featured: true,
    visualKind: "architecture-rag",
    highlight: "FLAGSHIP PRODUCT",
  },
  {
    id: "cabinet-maintain",
    title: "CABTAIN - Cabinet Maintain",
    year: "2026",
    category: "IoT & Hardware",
    summary:
      "Smart cabinet access-control and audit-trail prototype uniting ESP32, RFID RC522, reed switch sensing, solenoid lock pulse control, MQTT TLS via EMQX Cloud, and a real-time SSE dashboard.",
    tags: ["ESP32", "C++", "MQTT TLS", "Node.js", "SQLite"],
    repoUrl: "https://github.com/akbarekaputra01/cabinet-maintain",
    featured: true,
    visualKind: "architecture-iot",
    highlight: "HARDWARE + CLOUD",
  },
  {
    id: "rabkaera-platform",
    title: "Rabkaera Official Platform",
    year: "2026",
    category: "Full-Stack Web",
    summary:
      "Editorial studio website for Rabkaera built on Next.js 16, featuring an interactive AI Agent Assist PII-masking simulator, tiered showcases, and UU PDP security highlights.",
    tags: ["Next.js 16", "TypeScript", "Tailwind v4"],
    repoUrl: "https://github.com/rabkaera-hq/rabkaera",
    liveUrl: "https://rabkaera.vercel.app",
    liveLabel: "Live Site",
    visualKind: "ui-rabkaera",
  },
  {
    id: "nostressia",
    title: "Nostressia",
    year: "2026",
    category: "AI & ML",
    summary:
      "Full-stack stress monitoring and behavioral analytics ecosystem combining a React + Vite frontend, FastAPI service layer, Azure Blob Storage, MySQL, and ML inference pipelines.",
    tags: ["React", "FastAPI", "Scikit-Learn", "MySQL"],
    repoUrl: "https://github.com/akbarekaputra01/nostressia",
    liveUrl: "https://nostressia.vercel.app",
    liveLabel: "Live App",
    visualKind: "ui-nostressia",
  },
  {
    id: "aldes-burger",
    title: "Aldes Burger",
    year: "2026",
    category: "Full-Stack Web",
    summary:
      "Full-stack burger ordering web app with custom ingredient builder, real-time kitchen queue management, online payment via Midtrans, and a complete admin operations panel.",
    tags: ["Full-Stack", "Midtrans", "Real-Time Kitchen"],
    repoUrl: "https://github.com/akbarekaputra01/aldes-burger",
    liveUrl: "https://aldesburger.vercel.app",
    liveLabel: "Live Demo",
    visualKind: "ui-aldes",
  },
  {
    id: "hmda-mortgage",
    title: "HMDA Mortgage KDD",
    year: "2026",
    category: "AI & ML",
    summary:
      "Five-phase Knowledge Discovery in Databases pipeline analyzing 16+ million U.S. mortgage applications, delivered with an interactive insight explorer built for Mining Expo.",
    tags: ["Python", "Jupyter", "KDD Pipeline", "16M+ Rows"],
    repoUrl: "https://github.com/akbarekaputra01/HMDA-Mortgage",
    liveUrl: "https://hmdamortgage.vercel.app",
    liveLabel: "Live Site",
    visualKind: "ui-hmda",
  },
  {
    id: "rabkagpt",
    title: "RabkaGPT",
    year: "2024",
    category: "Mobile Apps",
    summary:
      "Cross-platform React Native AI assistant supporting text and voice conversations alongside image generation in a mobile-first chat interface.",
    tags: ["React Native", "Voice UI", "AI Chat"],
    repoUrl: "https://github.com/akbarekaputra01/rabkagpt_react_native_cli",
    liveUrl: "https://github.com/akbarekaputra01/rabkagpt_react_native_cli/releases",
    liveLabel: "Releases",
    visualKind: "image",
    imagePath: "/images/projects/rabkagpt.webp",
    imageAlt: "RabkaGPT mobile app screens showing AI chatbot and voice features",
  },
  {
    id: "smart-admin-rfid",
    title: "Smart Admin RFID",
    year: "2024",
    category: "IoT & Hardware",
    summary:
      "Web operations portal paired with an IoT RFID card scanner to streamline customer records, transaction logs, and full CRUD administration.",
    tags: ["PHP", "MySQL", "RFID IoT"],
    repoUrl: "https://github.com/akbarekaputra01/smart-admin-php-mysql-rfid",
    visualKind: "image",
    imagePath: "/images/projects/smart-admin.webp",
    imageAlt: "Smart Admin RFID web dashboard preview",
  },
  {
    id: "rabka-anime-list-web",
    title: "Rabka Anime List",
    year: "2024",
    category: "Full-Stack Web",
    summary:
      "Next.js platform for tracking, rating, and reviewing favorite anime titles with GitHub authentication, Prisma ORM, and PostgreSQL persistence.",
    tags: ["Next.js", "PostgreSQL", "Prisma"],
    repoUrl: "https://github.com/akbarekaputra01/rabkaanimelist",
    liveUrl: "https://rabkaanimelist.vercel.app",
    liveLabel: "Live Site",
    visualKind: "image",
    imagePath: "/images/projects/rabka-animelist-web.webp",
    imageAlt: "Rabka Anime List web application interface",
  },
  {
    id: "rabka-movie",
    title: "Rabka Movie",
    year: "2024",
    category: "Mobile Apps",
    summary:
      "Flutter movie discovery app powered by TMDB API and Firebase auth, complete with saved favorites and polished light and dark themes.",
    tags: ["Flutter", "Firebase", "TMDB API"],
    repoUrl: "https://github.com/akbarekaputra01/rabka_movie_flutter",
    liveUrl: "https://github.com/akbarekaputra01/rabka_movie_flutter/releases",
    liveLabel: "Releases",
    visualKind: "image",
    imagePath: "/images/projects/rabka-movie.webp",
    imageAlt: "Rabka Movie Flutter app interface preview",
  },
  {
    id: "appetizer-swiftui",
    title: "Appetizer App",
    year: "2024",
    category: "Mobile Apps",
    summary:
      "Native iOS ordering experience crafted in SwiftUI for browsing dishes, building orders, checking item details, and managing account profiles.",
    tags: ["SwiftUI", "iOS", "REST API"],
    repoUrl: "https://github.com/akbarekaputra01/Appetizers-SwiftUI",
    visualKind: "image",
    imagePath: "/images/projects/appetizer-swiftui.webp",
    imageAlt: "Appetizer SwiftUI iOS application screens",
  },
];

export const focusAreas = [
  {
    number: "01",
    title: "Applied AI & RAG Systems",
    description:
      "Grounded retrieval pipelines, local PII masking, and Human-in-the-Loop co-pilots designed for real business operations rather than fragile demos.",
    tags: ["RAG", "ChromaDB", "Gemini API", "FastAPI"],
    icon: "bot" as const,
  },
  {
    number: "02",
    title: "Full-Stack Web Engineering",
    description:
      "Fast, maintainable web apps and internal dashboards built with strong TypeScript foundations, clean data contracts, and practical deployment pipelines.",
    tags: ["Next.js", "React", "TypeScript", "Node.js"],
    icon: "globe" as const,
  },
  {
    number: "03",
    title: "Mobile Applications",
    description:
      "Responsive Android and iOS products across Flutter, React Native, Kotlin, and SwiftUI tailored for daily customer journeys and field teams.",
    tags: ["Flutter", "React Native", "SwiftUI", "Kotlin"],
    icon: "smartphone" as const,
  },
  {
    number: "04",
    title: "IoT, Embedded & Robotics",
    description:
      "Hardware-to-cloud telemetry bridging ESP32, Arduino, RFID scanners, sensors, and MQTT TLS streams directly into live operational web views.",
    tags: ["ESP32", "C / C++", "MQTT TLS", "Arduino"],
    icon: "cpu" as const,
  },
];

export const stackGroups = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C / C++", "Swift", "Kotlin", "Java", "PHP"],
  },
  {
    label: "AI & Data",
    items: ["RAG Architecture", "ChromaDB", "Google GenAI", "Scikit-Learn", "Jupyter", "PII Masking"],
  },
  {
    label: "Web & Mobile",
    items: ["Next.js", "React", "Tailwind CSS", "FastAPI", "Node.js", "Express", "Flutter", "SwiftUI"],
  },
  {
    label: "Infra & Hardware",
    items: ["Docker", "PostgreSQL", "MySQL", "SQLite", "Firebase", "ESP32", "MQTT TLS", "GitHub Actions"],
  },
];
