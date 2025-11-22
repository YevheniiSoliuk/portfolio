export const personalInfo = {
  name: "Yevhenii Soliuk",
  title: "Middle Full-Stack Developer",
  email: "y.soliuk02@gmail.com",
  phone: "+48 572 771 462",
  location: "Lublin, Poland",
  github: "https://github.com/yevheniisoliuk",
  linkedin: "https://linkedin.com/in/yevheniisoliuk",
  bio: {
    en: "Passionate full-stack developer with 2+ years of experience building scalable web applications using React, Node.js, and blockchain technologies. Specialized in creating efficient, secure, and user-friendly solutions.",
    pl: "Pasjonat full-stack developmentu z ponad 2-letnim doświadczeniem w tworzeniu skalowalnych aplikacji webowych przy użyciu React, Node.js i technologii blockchain. Specjalizuję się w tworzeniu wydajnych, bezpiecznych i przyjaznych użytkownikowi rozwiązań.",
    ua: "Захоплений full-stack розробник з понад 2-річним досвідом створення масштабованих веб-додатків з використанням React, Node.js та blockchain технологій. Спеціалізуюсь на створенні ефективних, безпечних та зручних рішень.",
  },
}

export const workExperience = [
  {
    id: "omisoft-middle",
    company: "OmiSoft",
    position: "Middle Full Stack Developer",
    location: "Remote",
    startDate: "2025-03",
    endDate: null,
    current: true,
    responsibilities: [
      "Developed and maintained scalable, efficient, secure and responsive web applications using React and Node.js",
      "Worked on web3 (EVM, Solana) integration into applications",
      "Setting up and monitoring application performance and implementing strategies to improve reliability",
      "Participating on pre sales and estimating projects",
      "Collaborated with cross-functional teams and with clients to define, design, and ship new features",
    ],
  },
  {
    id: "kvinivel",
    company: "Kvinivel",
    position: "Middle Full Stack Developer",
    location: "Remote",
    startDate: "2024-11",
    endDate: "2025-03",
    current: false,
    responsibilities: [
      "Developing front-end and back-end systems using React and Node.js",
      "Collaborating with UI/UX designers to create intuitive and responsive user interfaces",
      "Integrating various APIs and third-party services (AI, 2D and 3D graphics) to enhance and extend application functionality",
      "Reviewing code contributions to ensure high-quality standards and maintainable codebases",
      "Conducting performance optimization on both client-side and server-side",
    ],
  },
  {
    id: "omisoft-junior",
    company: "OmiSoft",
    position: "Junior Full Stack Developer",
    location: "Remote",
    startDate: "2023-07",
    endDate: "2024-11",
    current: false,
    responsibilities: [
      "Developed and maintained scalable, efficient, and responsive web applications using React and Node.js",
      "Worked on integrating various blockchains into applications, mainly EVM",
      "Estimated and planned development work using internal CRM",
      "Collaborated with cross-functional teams and with clients to define, design, and ship new features",
      "Mentored trainee full stack developers by reviewing their requests and helping with obstacles during tasks implementation",
    ],
  },
]

export const projects = [
  {
    id: "buzz-platform",
    name: "Buzz Platform",
    description:
      "Decentralized white-label iGaming solution with in-house games, advanced referral system and investment feature",
    tags: ["Web3", "React", "Node.js", "Blockchain", "Gaming"],
    featured: true,
  },
  {
    id: "xbuzz",
    name: "xBuzz",
    description:
      "Play-to-earn solution based on telegram mini app with advanced social tasks, referral system, multi-level system of upgrades functionalities that includes blockchain integration",
    tags: ["Telegram", "Web3", "React", "Blockchain"],
    featured: true,
  },
  {
    id: "spine",
    name: "Spine",
    description:
      "Platform that support authors in creation, publication, and selling books in different formats with extended AI features",
    tags: ["AI", "React", "Node.js", "Publishing"],
    featured: true,
  },
  {
    id: "metropio",
    name: "Metropio",
    description:
      "Tap-to-earn solution based on telegram mini app with advanced social tasks, referral system, and blockchain integration",
    tags: ["Telegram", "Web3", "React", "Blockchain"],
    featured: false,
  },
  {
    id: "betero",
    name: "Betero",
    description:
      "Web3 iGaming platform with integrated sportbook and various game providers, extensive referral and bonus systems",
    tags: ["Web3", "React", "Node.js", "Gaming", "Blockchain"],
    featured: true,
  },
]

export const techStack = {
  frontend: [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Redux",
    "Zustand",
    "HTML5",
    "SASS",
  ],
  backend: ["Node.js", "Express.js", "NestJS", "RESTful APIs", "GraphQL", "Socket.io"],
  database: ["PostgreSQL", "MongoDB", "Redis"],
  devops: ["AWS", "Digital Ocean", "Docker", "CI/CD"],
  blockchain: ["Web3", "Ethereum (EVM)", "Solana", "Smart Contracts", "wagmi"],
  tools: ["Git", "GitHub", "GitLab", "Swagger", "Postman", "Figma", "ESLint", "Prettier"],
}

export const education = [
  {
    id: "masters",
    institution: "Catholic University of Lublin",
    degree: "Master's degree in Software Engineering",
    startDate: "2023-10",
    endDate: "2025-06",
    location: "Lublin, Poland",
  },
  {
    id: "bachelors",
    institution: "Lublin University of Technologies",
    degree: "Bachelor's degree in Software Engineering",
    startDate: "2019-10",
    endDate: "2023-03",
    location: "Lublin, Poland",
  },
]

export const languages = [
  { name: "Ukrainian", level: "Native" },
  { name: "Polish", level: "Advanced (C1)" },
  { name: "English", level: "Upper Intermediate (B2)" },
  { name: "Russian", level: "Upper Intermediate (B2)" },
]
