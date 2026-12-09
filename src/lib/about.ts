// Content for the About page. Kept as data so the page stays readable and easy to update.

export const aboutHero = {
  src: "/opt/about-hero-1672.webp",
  srcSet: "/opt/about-hero-960.webp 960w, /opt/about-hero-1672.webp 1672w",
  alt: "Alvalen Shafelbilyunazra in a suit, looking out of an office window",
};

export const aboutBio = [
  "I am a forward-deployed software and AI engineer based in Malang, Indonesia. I work side by side with the people who will use what I build, and I care more about whether a product gets used than about how clever the code is.",
  "My work sits where modern web products meet enterprise systems. I have built government-scale services in Java and Spring Boot, full-stack SaaS products in Next.js and Node.js, and production AI features that range from multi-agent pipelines and retrieval-augmented generation to real-time voice agents.",
  "Today I build AI and booking products for hotels at Vouch Technology in Singapore, and I lead the technology at Intervyou, the AI interview-practice startup I founded. Intervyou has grown to more than 10,000 registered users, turned a profit without outside funding, and is supported by Google for Startups and NVIDIA Inception.",
  "I graduated from Universitas Negeri Malang as Best Computer Science Graduate with a 4.0 GPA. Along the way I co-led the Google Developer Group on campus, reached the national finals of PIMNAS twice, and won a gold medal at Indonesia Inventor Day for Monolens, a pair of offline translation smart glasses that I later patented.",
];

export const aboutPhotos = [
  { src: "/opt/about-one-1000.webp", small: "/opt/about-one-560.webp", width: 1000, height: 1000, alt: "Alvalen standing on a golf course beside a red buggy" },
  { src: "/opt/about-two-1000.webp", small: "/opt/about-two-560.webp", width: 1000, height: 1333, alt: "Alvalen on a golf course, looking down" },
  { src: "/opt/about-three-1000.webp", small: "/opt/about-three-560.webp", width: 1000, height: 1000, alt: "Alvalen at the beach at dusk" },
];

export const aboutQuote = "There are no limits to what you can accomplish.";

export const aboutSkills = [
  { title: "Web development", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Redux", "Zustand", "TanStack Query", "Laravel"] },
  { title: "Backend and APIs", items: ["Java Spring Boot", "Node.js", "NestJS", "Express", "PHP", "Python", "Flask", "FastAPI", "Golang", "Hibernate", "Prisma"] },
  { title: "Data", items: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "Oracle", "MongoDB", "Redis", "Firebase"] },
  { title: "AI and machine learning", items: ["Multi-agent pipelines", "RAG pipelines", "LLM fine-tuning", "Prompt engineering", "Gemini API", "OpenAI API", "Realtime voice AI", "TensorFlow", "PyTorch"] },
  { title: "Cloud and tooling", items: ["Google Cloud", "AWS", "Azure", "Docker", "GitHub Actions", "Vercel", "Linux and VPS", "Sentry", "Claude Code", "Codex"] },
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
