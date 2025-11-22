export interface Service {
  id: string
  icon: string
  title: {
    en: string
    pl: string
    ua: string
  }
  description: {
    en: string
    pl: string
    ua: string
  }
  features: {
    en: string[]
    pl: string[]
    ua: string[]
  }
  technologies: string[]
  pricing: {
    en: string
    pl: string
    ua: string
  }
}

export const servicesData: Service[] = [
  {
    id: "web-development",
    icon: "Code",
    title: {
      en: "Web Development",
      pl: "Tworzenie Stron Internetowych",
      ua: "Веб-Розробка",
    },
    description: {
      en: "Custom web applications built with modern technologies like React, Next.js, and Node.js. From landing pages to complex enterprise solutions.",
      pl: "Niestandardowe aplikacje internetowe zbudowane przy użyciu nowoczesnych technologii, takich jak React, Next.js i Node.js. Od stron docelowych po złożone rozwiązania korporacyjne.",
      ua: "Кастомні веб-додатки, побудовані з використанням сучасних технологій, таких як React, Next.js та Node.js. Від лендінгів до складних корпоративних рішень.",
    },
    features: {
      en: [
        "Responsive design for all devices",
        "SEO optimization",
        "Performance optimization",
        "Modern UI/UX design",
        "API integration",
        "Database design and implementation",
      ],
      pl: [
        "Responsywny design dla wszystkich urządzeń",
        "Optymalizacja SEO",
        "Optymalizacja wydajności",
        "Nowoczesny design UI/UX",
        "Integracja API",
        "Projektowanie i implementacja bazy danych",
      ],
      ua: [
        "Адаптивний дизайн для всіх пристроїв",
        "SEO оптимізація",
        "Оптимізація продуктивності",
        "Сучасний UI/UX дизайн",
        "Інтеграція API",
        "Проектування та реалізація бази даних",
      ],
    },
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Tailwind CSS"],
    pricing: {
      en: "Starting from $3,000",
      pl: "Od 3 000 USD",
      ua: "Від $3,000",
    },
  },
  {
    id: "mobile-development",
    icon: "Smartphone",
    title: {
      en: "Mobile Development",
      pl: "Tworzenie Aplikacji Mobilnych",
      ua: "Мобільна Розробка",
    },
    description: {
      en: "Native and cross-platform mobile applications for iOS and Android. Telegram mini apps and progressive web apps.",
      pl: "Natywne i wieloplatformowe aplikacje mobilne dla iOS i Android. Mini aplikacje Telegram i progresywne aplikacje internetowe.",
      ua: "Нативні та крос-платформні мобільні додатки для iOS та Android. Telegram міні-додатки та прогресивні веб-додатки.",
    },
    features: {
      en: [
        "Cross-platform development",
        "Native performance",
        "Offline functionality",
        "Push notifications",
        "In-app purchases",
        "App store optimization",
      ],
      pl: [
        "Rozwój wieloplatformowy",
        "Natywna wydajność",
        "Funkcjonalność offline",
        "Powiadomienia push",
        "Zakupy w aplikacji",
        "Optymalizacja sklepu z aplikacjami",
      ],
      ua: [
        "Крос-платформна розробка",
        "Нативна продуктивність",
        "Офлайн функціональність",
        "Push-сповіщення",
        "Покупки в додатку",
        "Оптимізація для магазинів додатків",
      ],
    },
    technologies: ["React Native", "Telegram Bot API", "Firebase", "Redux", "TypeScript"],
    pricing: {
      en: "Starting from $5,000",
      pl: "Od 5 000 USD",
      ua: "Від $5,000",
    },
  },
  {
    id: "web3-development",
    icon: "Blocks",
    title: {
      en: "Web3 Development",
      pl: "Rozwój Web3",
      ua: "Web3 Розробка",
    },
    description: {
      en: "Blockchain integration, smart contracts, and decentralized applications. NFT marketplaces, DeFi platforms, and crypto wallets.",
      pl: "Integracja blockchain, inteligentne kontrakty i zdecentralizowane aplikacje. Rynki NFT, platformy DeFi i portfele kryptowalut.",
      ua: "Інтеграція blockchain, смарт-контракти та децентралізовані додатки. NFT маркетплейси, DeFi платформи та крипто-гаманці.",
    },
    features: {
      en: [
        "Smart contract development",
        "Wallet integration",
        "Token creation and management",
        "NFT minting and trading",
        "DeFi protocol integration",
        "Blockchain security audit",
      ],
      pl: [
        "Rozwój inteligentnych kontraktów",
        "Integracja portfela",
        "Tworzenie i zarządzanie tokenami",
        "Mintowanie i handel NFT",
        "Integracja protokołu DeFi",
        "Audyt bezpieczeństwa blockchain",
      ],
      ua: [
        "Розробка смарт-контрактів",
        "Інтеграція гаманців",
        "Створення та управління токенами",
        "Мінтинг та торгівля NFT",
        "Інтеграція DeFi протоколів",
        "Аудит безпеки blockchain",
      ],
    },
    technologies: ["Solidity", "Ethereum", "Web3.js", "Ethers.js", "Hardhat", "IPFS", "Solana"],
    pricing: {
      en: "Starting from $8,000",
      pl: "Od 8 000 USD",
      ua: "Від $8,000",
    },
  },
  {
    id: "consulting",
    icon: "Rocket",
    title: {
      en: "Technical Consulting",
      pl: "Konsulting Techniczny",
      ua: "Технічний Консалтинг",
    },
    description: {
      en: "Expert advice on technology stack selection, architecture design, and development best practices. Code reviews and team mentoring.",
      pl: "Eksperckie porady dotyczące wyboru stosu technologicznego, projektowania architektury i najlepszych praktyk rozwoju. Przeglądy kodu i mentoring zespołu.",
      ua: "Експертні поради щодо вибору технологічного стеку, проектування архітектури та найкращих практик розробки. Код-рев'ю та менторинг команди.",
    },
    features: {
      en: [
        "Technology stack consultation",
        "Architecture design review",
        "Code quality assessment",
        "Performance optimization",
        "Security audit",
        "Team training and mentoring",
      ],
      pl: [
        "Konsultacja stosu technologicznego",
        "Przegląd projektu architektury",
        "Ocena jakości kodu",
        "Optymalizacja wydajności",
        "Audyt bezpieczeństwa",
        "Szkolenie i mentoring zespołu",
      ],
      ua: [
        "Консультація технологічного стеку",
        "Огляд проектування архітектури",
        "Оцінка якості коду",
        "Оптимізація продуктивності",
        "Аудит безпеки",
        "Навчання та менторинг команди",
      ],
    },
    technologies: ["React", "Node.js", "TypeScript", "System Design", "DevOps", "CI/CD"],
    pricing: {
      en: "$150/hour",
      pl: "150 USD/godzina",
      ua: "$150/година",
    },
  },
  {
    id: "maintenance",
    icon: "Shield",
    title: {
      en: "Maintenance & Support",
      pl: "Utrzymanie i Wsparcie",
      ua: "Підтримка та Обслуговування",
    },
    description: {
      en: "Ongoing maintenance, bug fixes, feature updates, and technical support for existing applications. Keep your app running smoothly.",
      pl: "Bieżące utrzymanie, poprawki błędów, aktualizacje funkcji i wsparcie techniczne dla istniejących aplikacji. Utrzymuj swoją aplikację w sprawności.",
      ua: "Постійне обслуговування, виправлення помилок, оновлення функцій та технічна підтримка існуючих додатків. Підтримуйте ваш додаток у робочому стані.",
    },
    features: {
      en: [
        "24/7 monitoring",
        "Bug fixes and patches",
        "Security updates",
        "Performance monitoring",
        "Feature enhancements",
        "Priority support",
      ],
      pl: [
        "Monitorowanie 24/7",
        "Poprawki błędów i łatki",
        "Aktualizacje bezpieczeństwa",
        "Monitorowanie wydajności",
        "Ulepszenia funkcji",
        "Priorytetowe wsparcie",
      ],
      ua: [
        "Моніторинг 24/7",
        "Виправлення помилок та патчі",
        "Оновлення безпеки",
        "Моніторинг продуктивності",
        "Покращення функцій",
        "Пріоритетна підтримка",
      ],
    },
    technologies: ["Monitoring Tools", "CI/CD", "Docker", "AWS", "Vercel", "GitHub Actions"],
    pricing: {
      en: "Starting from $500/month",
      pl: "Od 500 USD/miesiąc",
      ua: "Від $500/місяць",
    },
  },
  {
    id: "optimization",
    icon: "Zap",
    title: {
      en: "Performance Optimization",
      pl: "Optymalizacja Wydajności",
      ua: "Оптимізація Продуктивності",
    },
    description: {
      en: "Speed up your application with performance audits, code optimization, and infrastructure improvements. Improve user experience and SEO.",
      pl: "Przyspiesz swoją aplikację dzięki audytom wydajności, optymalizacji kodu i ulepszeniom infrastruktury. Popraw doświadczenie użytkownika i SEO.",
      ua: "Прискорте ваш додаток за допомогою аудитів продуктивності, оптимізації коду та покращень інфраструктури. Покращте користувацький досвід та SEO.",
    },
    features: {
      en: [
        "Performance audit",
        "Code splitting and lazy loading",
        "Image optimization",
        "Caching strategies",
        "Database query optimization",
        "CDN implementation",
      ],
      pl: [
        "Audyt wydajności",
        "Podział kodu i lazy loading",
        "Optymalizacja obrazów",
        "Strategie cachowania",
        "Optymalizacja zapytań do bazy danych",
        "Implementacja CDN",
      ],
      ua: [
        "Аудит продуктивності",
        "Розділення коду та lazy loading",
        "Оптимізація зображень",
        "Стратегії кешування",
        "Оптимізація запитів до бази даних",
        "Впровадження CDN",
      ],
    },
    technologies: ["Lighthouse", "WebPageTest", "Redis", "CDN", "Next.js", "Webpack"],
    pricing: {
      en: "Starting from $2,000",
      pl: "Od 2 000 USD",
      ua: "Від $2,000",
    },
  },
]

export function getService(id: string): Service | undefined {
  return servicesData.find((service) => service.id === id)
}
