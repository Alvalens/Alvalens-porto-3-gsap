export type ProjectImage = { src: string; width: number; height: number; alt: string };

export type Project = {
  slug: string;
  title: string;
  year: string;
  kind: string;
  role: string;
  /** One line a recruiter can read in three seconds. */
  tagline: string;
  /** Short paragraph for the home page card and meta description. */
  summary: string;
  overview: string[];
  highlights: string[];
  results: { value: string; label: string }[];
  stack: string[];
  links: { label: string; href: string }[];
  cover: ProjectImage;
  gallery: ProjectImage[];
};

const img = (src: string, width: number, height: number, alt: string): ProjectImage => ({ src, width, height, alt });

export const projects: Project[] = [
  {
    slug: "intervyou",
    title: "Intervyou",
    year: "2025",
    kind: "AI SaaS",
    role: "Founder & CTO",
    tagline: "AI interview practice that grew to 10,000+ users and turned a profit.",
    summary:
      "An AI interview simulator I founded and built. It reads your CV, runs a realistic interview, then scores your answers, voice and body language. 10,000+ registered users, profitable, and supported by Google for Startups and NVIDIA Inception.",
    overview: [
      "Intervyou helps students and job seekers practise interviews before the real one. It reads a candidate's CV, runs a realistic interview, and gives feedback that is specific to what they actually said.",
      "I started it, built the product, and lead a team of three to four people. It is bootstrapped, profitable, and now used in B2B pilots at two SMK Telkom schools.",
    ],
    highlights: [
      "Designed a multi-agent assessment engine: separate agents grade the content of an answer, how it was delivered, and non-verbal behaviour.",
      "Built a token-based payment system with Midtrans that safely handles many multi-step interview sessions running at once.",
      "Deployed on Google Cloud Run with Cloud SQL, with Sentry and uptime monitoring so problems surface before users report them.",
      "Led the team through several architecture changes without taking the product offline.",
    ],
    results: [
      { value: "10,000+", label: "registered users" },
      { value: "30–50%", label: "better session retention" },
      { value: "2", label: "school pilots (SMK Telkom)" },
    ],
    stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "Gemini API", "Midtrans", "Google Cloud Run", "Sentry"],
    links: [{ label: "Visit intervyou.me", href: "https://www.intervyou.me" }],
    cover: img("/image/projects/web/intervyou/intervyou-thumbnail.jpg", 1920, 1080, "Intervyou landing page"),
    gallery: [
      img("/image/projects/web/intervyou/intervyou-1.png", 1919, 1199, "Intervyou interview simulation screen"),
      img("/image/projects/web/intervyou/intervyou-2.jpeg", 1600, 757, "Intervyou feedback report"),
      img("/image/projects/web/intervyou/intervyou-3.webp", 1100, 585, "Intervyou product overview"),
    ],
  },
  {
    slug: "quanta",
    title: "Quanta",
    year: "2026",
    kind: "AI agent",
    role: "Solo build",
    tagline: "An AI agent that watches my stock portfolio so I don't react to noise.",
    summary:
      "A self-hosted AI agent for the Indonesian stock market. It reads the news and the numbers five times a day, finds undervalued stocks, and sends me a reasoned alert on Discord. It never trades on its own.",
    overview: [
      "Quanta monitors my personal portfolio on the Indonesia Stock Exchange. Five times a day it gathers news, foreign fund flow and macro indicators, shortlists candidates, and writes up what it would do and why.",
      "It is built to keep me rational: it prefers steady buying over reacting to headlines, shows its confidence, and grades its own past calls.",
    ],
    highlights: [
      "Two models work in sequence: a fast one scouts 10–15 candidates, then a stronger one analyses the valuation and technical data in depth.",
      "Hard-coded guardrails and a confidence threshold stop it from recommending reactive moves.",
      "Every recommendation is automatically re-scored after 7, 14 and 30 days, so accuracy is measured rather than assumed.",
      "A chat panel answers questions such as \"should I keep buying BBRI?\" using live data fetched through tool calling.",
    ],
    results: [
      { value: "5×", label: "market scans per day" },
      { value: "13", label: "news feeds read" },
      { value: "7 / 14 / 30", label: "day self-grading" },
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "Gemini API", "Tool calling", "Discord webhooks"],
    links: [
      {
        label: "Read the write-up",
        href: "https://medium.com/@alvalens/automating-rationality-why-i-built-an-ai-sentinel-for-my-idx-portfolio-5020cc8e4ea4",
      },
    ],
    cover: img("/image/projects/web/quanta/quanta-thumbnail.png", 2880, 1800, "Quanta dashboard"),
    gallery: [
      img("/image/projects/web/quanta/quanta3.png", 2880, 1800, "Quanta strategic intelligence feed"),
      img("/image/projects/web/quanta/quanta2.png", 2880, 2088, "Quanta stock breakdown"),
      img("/image/projects/web/quanta/quanta4.png", 1221, 1022, "Quanta chat panel"),
    ],
  },
  {
    slug: "modesakti",
    title: "ModeSakti",
    year: "2026",
    kind: "Education platform",
    role: "Full-stack developer",
    tagline: "A national library where Indonesian teachers share classroom innovations.",
    summary:
      "A platform where teachers across Indonesia submit, review and discover teaching innovations, from inclusive education to assistive technology. Every submission is checked by a validator before it is published.",
    overview: [
      "ModeSakti gives Indonesian teachers one place to publish and find classroom innovations: inclusive education, assistive technology and adaptive learning materials.",
      "Teachers submit their work, validators review it, and admins curate the catalogue. Published work can be searched, downloaded, rated and reviewed.",
    ],
    highlights: [
      "Built the review workflow: a submission moves from draft to pending to published (or rejected), with a full audit trail.",
      "Three roles — teacher, validator, admin — each see only what they are allowed to, enforced on the server.",
      "Contributors automatically receive certificates and portfolio badges for published work.",
      "Fast server-side tables with search and filters, built once and reused across every admin screen.",
    ],
    results: [
      { value: "3", label: "roles with separate permissions" },
      { value: "4", label: "review stages per submission" },
      { value: "Live", label: "at modesakti.com" },
    ],
    stack: ["Laravel 12", "Inertia.js", "React", "shadcn/ui", "Tailwind CSS", "MySQL"],
    links: [{ label: "Visit modesakti.com", href: "http://modesakti.com" }],
    cover: img("/image/projects/web/modesakti/modesakti-thumbnail.png", 1919, 1199, "ModeSakti home page"),
    gallery: [
      img("/image/projects/web/modesakti/modesakti1.png", 1919, 1199, "ModeSakti innovation explorer"),
      img("/image/projects/web/modesakti/modesakti2.png", 1919, 1199, "ModeSakti submission detail"),
      img("/image/projects/web/modesakti/modesakti3.png", 1919, 1199, "ModeSakti dashboard"),
      img("/image/projects/web/modesakti/modesakti4.png", 1918, 1199, "ModeSakti validation screen"),
    ],
  },
  {
    slug: "simadun",
    title: "Simadun",
    year: "2024",
    kind: "University system",
    role: "Full-stack developer",
    tagline: "The system Universitas Negeri Malang uses to run doctoral examinations.",
    summary:
      "The official dissertation and exam management system for doctoral students at Universitas Negeri Malang. It replaced a manual, paper-based process and is used today by faculty and PhD students.",
    overview: [
      "Simadun manages the five kinds of examination a doctoral student goes through at the Department of Electrical Engineering and Informatics, Universitas Negeri Malang.",
      "Students apply online and follow their status; lecturers and programme heads approve requests, schedule exams and see the whole pipeline in one dashboard.",
    ],
    highlights: [
      "Replaced manual scheduling with one role-based system for students, lecturers and programme heads.",
      "Online applications with status tracking and notifications for every exam stage.",
      "Dashboards for programme heads to approve requests and plan examiners and rooms.",
      "Built, deployed and handed over to the department, where it is still in daily use.",
    ],
    results: [
      { value: "5", label: "exam types managed" },
      { value: "In use", label: "by faculty and PhD students" },
      { value: "0", label: "paper forms" },
    ],
    stack: ["Laravel", "MySQL", "Bootstrap", "jQuery", "DataTables"],
    links: [],
    cover: img("/image/projects/web/simadun/simadun-thumbnail.png", 1920, 1080, "Simadun login page"),
    gallery: [
      img("/image/projects/web/simadun/simadun1.png", 1919, 1079, "Simadun dashboard"),
      img("/image/projects/web/simadun/simadun2.png", 1919, 1079, "Simadun exam applications"),
      img("/image/projects/web/simadun/simadun3.png", 1919, 1078, "Simadun exam schedule"),
      img("/image/projects/web/simadun/simadun4.png", 1919, 1079, "Simadun exam detail"),
    ],
  },
  {
    slug: "iv-kogen",
    title: "iv-kogen",
    year: "2026",
    kind: "Internal AI tool",
    role: "Solo build",
    tagline: "One prompt in, on-brand social content out.",
    summary:
      "An AI content studio for Intervyou's marketing team. It learns the brand from real documents, then writes carousels, video scripts and captions that already sound like the brand.",
    overview: [
      "Marketing content used to go brief, copy, revise, repeat. iv-kogen replaces that loop with a single prompt that already knows the brand's voice, colours and past posts.",
      "It is used inside Intervyou for Instagram carousels, video scripts, captions and trend-based content ideas.",
    ],
    highlights: [
      "Brand documents are split by sentence, embedded, and retrieved at generation time, so every output is grounded in real material rather than improvised.",
      "A separate brand-assets layer feeds in the colour palette, style references and earlier on-brand posts.",
      "The carousel editor supports multi-turn image edits with version branching, so a designer can go back and try another direction.",
      "Content ideas are researched with live Google Search, and access is gated by invite code.",
    ],
    results: [
      { value: "4", label: "content types generated" },
      { value: "1", label: "prompt instead of a brief cycle" },
      { value: "RAG", label: "grounded in brand documents" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Gemini API", "RAG", "PostgreSQL", "Prisma", "Vercel Blob"],
    links: [],
    cover: img("/image/projects/ai/iv-kogen/iv-kogen-thumbnail.png", 1919, 1199, "iv-kogen content studio"),
    gallery: [
      img("/image/projects/ai/iv-kogen/iv-kogen1.png", 1919, 1199, "iv-kogen knowledge base"),
      img("/image/projects/ai/iv-kogen/iv-kogen2.png", 1919, 1199, "iv-kogen content ideas"),
      img("/image/projects/ai/iv-kogen/iv-kogen3.png", 1919, 1199, "iv-kogen carousel editor"),
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
