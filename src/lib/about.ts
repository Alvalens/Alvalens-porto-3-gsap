// Content for the About page. Kept as data so the page stays readable and easy to update.

export const aboutHero = {
  src: "/opt/about-hero-1672.webp",
  srcSet: "/opt/about-hero-960.webp 960w, /opt/about-hero-1672.webp 1672w",
  alt: "Alvalen Shafelbilyunazra in a suit, looking out of an office window",
};

export const aboutBio = [
  "I build AI products the way they actually get adopted: sitting next to the customer, shipping in days, and staying until it works in their hands.",
  "That is what forward-deployed means to me. Most AI projects stall between a good demo and something a business can depend on. I work in that gap, turning models, agents and voice into features with real users, real payments and real uptime.",
  "At Vouch Technology I build for hotels: an AI voice agent that answers guest calls and takes actions, and the booking platform behind it, which went from first commit to live in about two weeks. At Intervyou, the startup I founded, a team of agents scores interview answers on content, voice and body language. It has grown past 10,000 registered users and pays for itself.",
  "I am AI-native in how I work, too. Coding agents such as Claude Code and Codex are part of my daily loop for exploring codebases, implementing, testing and debugging, which is how one engineer can cover the ground of a small team without cutting corners.",
  "Underneath that is a conventional engineering base. I spent a year on a Singapore government platform in Java and Spring Boot, where a silent bug or a slow page is not an option, and I graduated from Universitas Negeri Malang as Best Computer Science Graduate with a 4.0 GPA.",
];

// Short principles shown as a row of cards.
export const aboutPrinciples = [
  { title: "Start with the customer", body: "I would rather watch someone use a rough version on day three than polish a guess for a month." },
  { title: "Agents need guardrails", body: "Tool calling, confidence thresholds, graceful fallbacks and self-checks are what separate a demo from a product." },
  { title: "Measure, then trust", body: "I put numbers on quality and speed, from retention to response times, and let them decide what ships." },
  { title: "Own it end to end", body: "Frontend, backend, data, deployment and the alert when something breaks. If it is live, it is mine." },
];

export const aboutPhotos = [
  { src: "/opt/about-one-1000.webp", small: "/opt/about-one-560.webp", width: 1000, height: 1000, alt: "Alvalen standing on a golf course beside a red buggy" },
  { src: "/opt/about-two-1000.webp", small: "/opt/about-two-560.webp", width: 1000, height: 1333, alt: "Alvalen on a golf course, looking down" },
  { src: "/opt/about-three-1000.webp", small: "/opt/about-three-560.webp", width: 1000, height: 1000, alt: "Alvalen at the beach at dusk" },
];

export const aboutQuote = "There are no limits to what you can accomplish.";

export const aboutSkills = [
  { title: "AI and agents", items: ["Multi-agent systems", "Tool calling", "Realtime voice agents", "RAG pipelines", "LLM fine-tuning", "Prompt and context engineering", "Gemini API", "OpenAI API", "Claude Code", "Codex", "TensorFlow", "PyTorch"] },
  { title: "Web development", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Redux", "Zustand", "TanStack Query", "Laravel"] },
  { title: "Backend and APIs", items: ["Java Spring Boot", "Node.js", "NestJS", "Express", "PHP", "Python", "Flask", "FastAPI", "Golang", "Hibernate", "Prisma"] },
  { title: "Data", items: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "Oracle", "MongoDB", "Redis", "Firebase"] },
    { title: "Cloud and tooling", items: ["Google Cloud", "AWS", "Azure", "Docker", "GitHub Actions", "Vercel", "Linux and VPS", "Sentry"] },
  { title: "Mobile", items: ["React Native", "Flutter", "Dart"] },
];

export const aboutExperience = [
  {
    time: "Aug 2026 – Present",
    role: "Fullstack Engineer",
    company: "Vouch Technology PTE LTD",
    place: "Singapore, remote",
    points: [
      "Shipped full-stack production features within days, including taking a new hotel booking platform from development to go-live in about two weeks.",
      "Built a production AI voice system on Twilio Voice with OpenAI and Gemini Realtime that answers hotel-specific questions, calls tools, handles interruptions and recovers from errors.",
      "Built booking-engine workflows covering availability and rate calculation, multi-room booking, reservation holds, Stripe payments, webhooks on GCP Cloud Tasks and hotel-system integration.",
    ],
  },
  {
    time: "Jun 2025 – Present",
    role: "Founder & Chief Technology Officer (part-time)",
    company: "Intervyou",
    place: "Malang, remote",
    points: [
      "Bootstrapped an AI interview-practice SaaS to 10,000+ registered users and profitability on GCP Cloud Run, with support from Google for Startups and NVIDIA Inception.",
      "Designed a multi-agent assessment engine that scores answer content, voice delivery and body language, improving session retention by 30 to 50 percent.",
      "Designed token-based pricing and payments for school pilots across two SMK Telkom schools, and led a team of three to four.",
    ],
  },
  {
    time: "Aug 2025 – Aug 2026",
    role: "Fullstack Programmer",
    company: "MGG Software PTE LTD",
    place: "Malang, hybrid",
    points: [
      "Worked on a large Singapore government platform in Spring Boot and React across three Microsoft SQL Server databases and one Oracle database, secured with Azure AD.",
      "Fixed a critical silent data-loss bug by reworking transaction boundaries across eight workflow services.",
      "Cut response times by about 50 percent on high-traffic pages and delivered a third-party government integration with zero incidents after launch.",
    ],
  },
  {
    time: "Feb 2025 – Aug 2025",
    role: "IT Implementation Specialist",
    company: "Joki Proyek",
    place: "Contract",
    points: ["Designed internal microservices, refactored legacy monolith modules and tuned messaging systems using Laravel, Next.js, MySQL, PostgreSQL and Docker."],
  },
  {
    time: "Sep 2023 – Jul 2025",
    role: "Web Developer & AI Consultant",
    company: "Freelance",
    place: "Malang",
    points: [
      "Built a multi-modal AI mental-health support system for a research client using the Gemini API, retrieval-augmented generation and domain-specific fine-tuning.",
      "Delivered 15+ projects across learning platforms, e-commerce and ERP systems, with 70 to 80 percent of clients returning.",
    ],
  },
  {
    time: "Jul 2024 – Jan 2025",
    role: "AI Trainer",
    company: "Outlier AI",
    place: "Remote, freelance",
    points: ["Trained and evaluated large language models through human feedback, checking responses and improving how well they follow instructions."],
  },
  {
    time: "Aug 2023 – Feb 2025",
    role: "IoT & Fullstack Developer",
    company: "PT Hafdzamedia Teknologi Aplikasi",
    place: "Malang",
    points: [
      "Fixed slow database queries in legacy Laravel apps, cutting page responses from 3 to 8 seconds down to under 300 milliseconds.",
      "Built real-time learning features such as live notifications, chat and progress sync, added Redis caching to payments, and set up zero-downtime deployment with GitHub Actions.",
    ],
  },
];

export const aboutEducation = {
  school: "Universitas Negeri Malang",
  degree: "Bachelor of Computer Science (S1 Teknik Informatika)",
  years: "2022 – 2025",
  facts: [
    "GPA 4.0 out of 4.0",
    "Best Computer Science Graduate",
    "Top 3 Most Outstanding Student (Mawapres), Faculty of Engineering",
    "Co-lead, Google Developer Group on Campus",
  ],
};

export const aboutAwards = [
  { title: "Patent holder", detail: "Monolens: a deep-learning language translation model (2024)" },
  { title: "Gold medal and special award", detail: "Indonesia Inventor Day 2024" },
  { title: "National finalist, twice", detail: "PIMNAS 36 and 37, Indonesia's National Student Science Week" },
  { title: "Bronze, third place", detail: "National Student Digital Innovation Competition (LIDM) 2024" },
];

export const aboutCertifications = [
  { title: "IBM Full Stack Software Developer", detail: "IBM, 2025" },
  { title: "Generative AI with Large Language Models", detail: "DeepLearning.AI and AWS, 2025" },
  { title: "Deep Learning Specialization", detail: "DeepLearning.AI, 2025" },
];
