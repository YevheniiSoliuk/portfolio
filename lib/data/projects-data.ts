export interface Project {
  id: string
  name: string
  description: {
    en: string
    pl: string
    ua: string
  }
  fullDescription: {
    en: string
    pl: string
    ua: string
  }
  tags: string[]
  featured: boolean
  year: string
  role: string
  company: string
  technologies: string[]
  challenges: {
    en: string[]
    pl: string[]
    ua: string[]
  }
  solutions: {
    en: string[]
    pl: string[]
    ua: string[]
  }
  results: {
    en: string[]
    pl: string[]
    ua: string[]
  }
  images: string[]
}

export const projectsData: Project[] = [
  {
    id: "buzz-platform",
    name: "Buzz Platform",
    description: {
      en: "Decentralized white-label iGaming solution with in-house games, advanced referral system and investment feature",
      pl: "Zdecentralizowane rozwiązanie iGaming white-label z własnymi grami, zaawansowanym systemem poleceń i funkcją inwestycyjną",
      ua: "Децентралізоване white-label рішення для iGaming з власними іграми, просунутою реферальною системою та інвестиційною функцією",
    },
    fullDescription: {
      en: "Buzz Platform is a comprehensive decentralized iGaming solution that provides a white-label platform for operators. The platform includes in-house developed games, a sophisticated referral system, and unique investment features that allow users to participate in the platform's growth.",
      pl: "Buzz Platform to kompleksowe zdecentralizowane rozwiązanie iGaming, które zapewnia platformę white-label dla operatorów. Platforma zawiera gry opracowane wewnętrznie, zaawansowany system poleceń i unikalne funkcje inwestycyjne, które pozwalają użytkownikom uczestniczyć we wzroście platformy.",
      ua: "Buzz Platform - це комплексне децентралізоване рішення для iGaming, яке надає white-label платформу для операторів. Платформа включає власні розроблені ігри, складну реферальну систему та унікальні інвестиційні функції, які дозволяють користувачам брати участь у зростанні платформи.",
    },
    tags: ["Web3", "React", "Node.js", "Blockchain", "Gaming"],
    featured: true,
    year: "2024",
    role: "Full Stack Developer",
    company: "OmiSoft",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Web3",
      "Ethereum",
      "Smart Contracts",
      "Redux",
      "Socket.io",
    ],
    challenges: {
      en: [
        "Implementing secure blockchain integration for financial transactions",
        "Building a scalable real-time gaming infrastructure",
        "Creating a complex multi-level referral system",
        "Ensuring fair play and preventing cheating in decentralized environment",
      ],
      pl: [
        "Implementacja bezpiecznej integracji blockchain dla transakcji finansowych",
        "Budowanie skalowalnej infrastruktury gier w czasie rzeczywistym",
        "Tworzenie złożonego wielopoziomowego systemu poleceń",
        "Zapewnienie uczciwej gry i zapobieganie oszustwom w zdecentralizowanym środowisku",
      ],
      ua: [
        "Реалізація безпечної інтеграції blockchain для фінансових транзакцій",
        "Побудова масштабованої інфраструктури для ігор у реальному часі",
        "Створення складної багаторівневої реферальної системи",
        "Забезпечення чесної гри та запобігання шахрайству в децентралізованому середовищі",
      ],
    },
    solutions: {
      en: [
        "Implemented smart contracts for transparent and secure transactions",
        "Built microservices architecture for game servers with load balancing",
        "Developed automated referral tracking system with blockchain verification",
        "Created comprehensive audit logging and anti-cheat mechanisms",
      ],
      pl: [
        "Zaimplementowano inteligentne kontrakty dla przejrzystych i bezpiecznych transakcji",
        "Zbudowano architekturę mikroserwisów dla serwerów gier z równoważeniem obciążenia",
        "Opracowano zautomatyzowany system śledzenia poleceń z weryfikacją blockchain",
        "Stworzono kompleksowe mechanizmy logowania audytu i przeciwdziałania oszustwom",
      ],
      ua: [
        "Реалізовано смарт-контракти для прозорих та безпечних транзакцій",
        "Побудовано мікросервісну архітектуру для ігрових серверів з балансуванням навантаження",
        "Розроблено автоматизовану систему відстеження рефералів з верифікацією blockchain",
        "Створено комплексні механізми аудит-логування та протидії шахрайству",
      ],
    },
    results: {
      en: [
        "Successfully launched platform with 10,000+ active users",
        "Processed over $1M in secure blockchain transactions",
        "Achieved 99.9% uptime for gaming infrastructure",
        "Generated 30% user growth through referral system",
      ],
      pl: [
        "Pomyślnie uruchomiono platformę z ponad 10 000 aktywnymi użytkownikami",
        "Przetworzono ponad 1 milion dolarów w bezpiecznych transakcjach blockchain",
        "Osiągnięto 99,9% czasu pracy infrastruktury gier",
        "Wygenerowano 30% wzrostu użytkowników dzięki systemowi poleceń",
      ],
      ua: [
        "Успішно запущено платформу з понад 10 000 активних користувачів",
        "Оброблено понад $1M у безпечних blockchain транзакціях",
        "Досягнуто 99.9% часу роботи ігрової інфраструктури",
        "Згенеровано 30% зростання користувачів через реферальну систему",
      ],
    },
    images: ["/gaming-platform-dashboard.jpg"],
  },
  {
    id: "xbuzz",
    name: "xBuzz",
    description: {
      en: "Play-to-earn solution based on telegram mini app with advanced social tasks, referral system, multi-level system of upgrades functionalities that includes blockchain integration",
      pl: "Rozwiązanie play-to-earn oparte na mini aplikacji telegram z zaawansowanymi zadaniami społecznościowymi, systemem poleceń, wielopoziomowym systemem ulepszeń z integracją blockchain",
      ua: "Play-to-earn рішення на базі telegram міні-додатку з просунутими соціальними завданнями, реферальною системою, багаторівневою системою покращень з інтеграцією blockchain",
    },
    fullDescription: {
      en: "xBuzz is an innovative play-to-earn Telegram mini app that combines social engagement with blockchain rewards. Users complete social tasks, invite friends, and upgrade their accounts to earn cryptocurrency rewards.",
      pl: "xBuzz to innowacyjna aplikacja mini Telegram play-to-earn, która łączy zaangażowanie społeczne z nagrodami blockchain. Użytkownicy wykonują zadania społeczne, zapraszają znajomych i ulepszają swoje konta, aby zdobywać nagrody w kryptowalutach.",
      ua: "xBuzz - це інноваційний Telegram міні-додаток play-to-earn, який поєднує соціальну взаємодію з blockchain винагородами. Користувачі виконують соціальні завдання, запрошують друзів та покращують свої акаунти для отримання криптовалютних винагород.",
    },
    tags: ["Telegram", "Web3", "React", "Blockchain"],
    featured: true,
    year: "2024",
    role: "Full Stack Developer",
    company: "OmiSoft",
    technologies: ["React", "TypeScript", "Node.js", "Telegram Bot API", "Web3", "Solana", "MongoDB", "Redis"],
    challenges: {
      en: [
        "Integrating Telegram Mini App API with blockchain functionality",
        "Building efficient task verification system",
        "Implementing real-time updates for social interactions",
        "Optimizing performance for mobile devices",
      ],
      pl: [
        "Integracja API Telegram Mini App z funkcjonalnością blockchain",
        "Budowanie wydajnego systemu weryfikacji zadań",
        "Implementacja aktualizacji w czasie rzeczywistym dla interakcji społecznych",
        "Optymalizacja wydajności dla urządzeń mobilnych",
      ],
      ua: [
        "Інтеграція Telegram Mini App API з blockchain функціональністю",
        "Побудова ефективної системи верифікації завдань",
        "Реалізація оновлень у реальному часі для соціальних взаємодій",
        "Оптимізація продуктивності для мобільних пристроїв",
      ],
    },
    solutions: {
      en: [
        "Created seamless Telegram WebApp integration with wallet connection",
        "Developed automated task verification using social media APIs",
        "Implemented WebSocket connections for real-time notifications",
        "Optimized bundle size and implemented lazy loading",
      ],
      pl: [
        "Stworzono bezproblemową integrację Telegram WebApp z połączeniem portfela",
        "Opracowano automatyczną weryfikację zadań przy użyciu API mediów społecznościowych",
        "Zaimplementowano połączenia WebSocket dla powiadomień w czasie rzeczywistym",
        "Zoptymalizowano rozmiar pakietu i zaimplementowano lazy loading",
      ],
      ua: [
        "Створено безшовну інтеграцію Telegram WebApp з підключенням гаманця",
        "Розроблено автоматизовану верифікацію завдань за допомогою API соціальних мереж",
        "Реалізовано WebSocket з'єднання для сповіщень у реальному часі",
        "Оптимізовано розмір бандлу та реалізовано lazy loading",
      ],
    },
    results: {
      en: [
        "Reached 50,000+ active users within first month",
        "Achieved 4.8/5 rating in Telegram app store",
        "Distributed over $100K in rewards to users",
        "Maintained 95% user retention rate",
      ],
      pl: [
        "Osiągnięto ponad 50 000 aktywnych użytkowników w pierwszym miesiącu",
        "Uzyskano ocenę 4,8/5 w sklepie aplikacji Telegram",
        "Rozdystrybuowano ponad 100 000 USD nagród dla użytkowników",
        "Utrzymano 95% wskaźnik retencji użytkowników",
      ],
      ua: [
        "Досягнуто 50 000+ активних користувачів протягом першого місяця",
        "Отримано рейтинг 4.8/5 в магазині додатків Telegram",
        "Розподілено понад $100K винагород користувачам",
        "Підтримано 95% рівень утримання користувачів",
      ],
    },
    images: ["/telegram-mini-app-interface.jpg"],
  },
  {
    id: "spine",
    name: "Spine",
    description: {
      en: "Platform that support authors in creation, publication, and selling books in different formats with extended AI features",
      pl: "Platforma wspierająca autorów w tworzeniu, publikacji i sprzedaży książek w różnych formatach z rozszerzonymi funkcjami AI",
      ua: "Платформа, яка підтримує авторів у створенні, публікації та продажу книг у різних форматах з розширеними AI функціями",
    },
    fullDescription: {
      en: "Spine is a comprehensive publishing platform that empowers authors with AI-assisted writing tools, multi-format publishing capabilities, and integrated e-commerce features. The platform streamlines the entire book creation and distribution process.",
      pl: "Spine to kompleksowa platforma wydawnicza, która wspiera autorów narzędziami do pisania wspomaganymi AI, możliwościami publikacji w wielu formatach i zintegrowanymi funkcjami e-commerce. Platforma usprawnia cały proces tworzenia i dystrybucji książek.",
      ua: "Spine - це комплексна видавнича платформа, яка надає авторам інструменти для написання з підтримкою AI, можливості публікації у різних форматах та інтегровані функції електронної комерції. Платформа оптимізує весь процес створення та розповсюдження книг.",
    },
    tags: ["AI", "React", "Node.js", "Publishing"],
    featured: true,
    year: "2024",
    role: "Full Stack Developer",
    company: "Kvinivel",
    technologies: ["React", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "OpenAI API", "Stripe", "AWS S3"],
    challenges: {
      en: [
        "Integrating multiple AI models for writing assistance",
        "Supporting various book formats (PDF, EPUB, MOBI)",
        "Building secure payment and royalty distribution system",
        "Implementing collaborative editing features",
      ],
      pl: [
        "Integracja wielu modeli AI do pomocy w pisaniu",
        "Obsługa różnych formatów książek (PDF, EPUB, MOBI)",
        "Budowanie bezpiecznego systemu płatności i dystrybucji tantiem",
        "Implementacja funkcji edycji współpracy",
      ],
      ua: [
        "Інтеграція декількох AI моделей для допомоги у написанні",
        "Підтримка різних форматів книг (PDF, EPUB, MOBI)",
        "Побудова безпечної системи платежів та розподілу роялті",
        "Реалізація функцій спільного редагування",
      ],
    },
    solutions: {
      en: [
        "Integrated OpenAI GPT models with custom prompts for writing assistance",
        "Developed conversion pipeline for multiple e-book formats",
        "Implemented Stripe Connect for automated royalty payments",
        "Built real-time collaborative editor using operational transformation",
      ],
      pl: [
        "Zintegrowano modele OpenAI GPT z niestandardowymi promptami do pomocy w pisaniu",
        "Opracowano pipeline konwersji dla wielu formatów e-booków",
        "Zaimplementowano Stripe Connect dla automatycznych płatności tantiem",
        "Zbudowano edytor współpracy w czasie rzeczywistym przy użyciu transformacji operacyjnej",
      ],
      ua: [
        "Інтегровано моделі OpenAI GPT з кастомними промптами для допомоги у написанні",
        "Розроблено конвеєр конвертації для декількох форматів електронних книг",
        "Реалізовано Stripe Connect для автоматизованих роялті платежів",
        "Побудовано редактор для спільної роботи у реальному часі з використанням операційної трансформації",
      ],
    },
    results: {
      en: [
        "Onboarded 1,000+ authors in first 6 months",
        "Published 500+ books across all formats",
        "Processed $250K+ in book sales",
        "Achieved 85% author satisfaction rate",
      ],
      pl: [
        "Pozyskano ponad 1000 autorów w ciągu pierwszych 6 miesięcy",
        "Opublikowano ponad 500 książek we wszystkich formatach",
        "Przetworzono ponad 250 000 USD sprzedaży książek",
        "Osiągnięto 85% wskaźnik zadowolenia autorów",
      ],
      ua: [
        "Залучено 1000+ авторів протягом перших 6 місяців",
        "Опубліковано 500+ книг у всіх форматах",
        "Оброблено $250K+ продажів книг",
        "Досягнуто 85% рівень задоволеності авторів",
      ],
    },
    images: ["/book-publishing-platform-editor.jpg"],
  },
  {
    id: "metropio",
    name: "Metropio",
    description: {
      en: "Tap-to-earn solution based on telegram mini app with advanced social tasks, referral system, and blockchain integration",
      pl: "Rozwiązanie tap-to-earn oparte na mini aplikacji telegram z zaawansowanymi zadaniami społecznościowymi, systemem poleceń i integracją blockchain",
      ua: "Tap-to-earn рішення на базі telegram міні-додатку з просунутими соціальними завданнями, реферальною системою та інтеграцією blockchain",
    },
    fullDescription: {
      en: "Metropio is a tap-to-earn Telegram game that rewards users for engagement and social activities. Built with blockchain integration for transparent reward distribution.",
      pl: "Metropio to gra Telegram tap-to-earn, która nagradza użytkowników za zaangażowanie i aktywności społeczne. Zbudowana z integracją blockchain dla przejrzystej dystrybucji nagród.",
      ua: "Metropio - це Telegram гра tap-to-earn, яка винагороджує користувачів за активність та соціальні дії. Побудована з інтеграцією blockchain для прозорого розподілу винагород.",
    },
    tags: ["Telegram", "Web3", "React", "Blockchain"],
    featured: false,
    year: "2024",
    role: "Full Stack Developer",
    company: "OmiSoft",
    technologies: ["React", "TypeScript", "Node.js", "Telegram Bot API", "Web3", "MongoDB"],
    challenges: {
      en: ["Optimizing tap mechanics for smooth UX", "Preventing bot abuse", "Scaling for viral growth"],
      pl: [
        "Optymalizacja mechaniki tapowania dla płynnego UX",
        "Zapobieganie nadużyciom botów",
        "Skalowanie dla wirusowego wzrostu",
      ],
      ua: [
        "Оптимізація механіки тапів для плавного UX",
        "Запобігання зловживанням ботами",
        "Масштабування для вірусного зростання",
      ],
    },
    solutions: {
      en: [
        "Implemented client-side prediction with server validation",
        "Added rate limiting and fingerprinting",
        "Built horizontally scalable architecture",
      ],
      pl: [
        "Zaimplementowano przewidywanie po stronie klienta z walidacją serwera",
        "Dodano ograniczanie szybkości i fingerprinting",
        "Zbudowano horyzontalnie skalowalną architekturę",
      ],
      ua: [
        "Реалізовано передбачення на стороні клієнта з валідацією сервера",
        "Додано обмеження швидкості та фінгерпринтинг",
        "Побудовано горизонтально масштабовану архітектуру",
      ],
    },
    results: {
      en: ["100,000+ downloads in first week", "Average session time of 15 minutes", "Viral coefficient of 1.5"],
      pl: ["Ponad 100 000 pobrań w pierwszym tygodniu", "Średni czas sesji 15 minut", "Współczynnik wirusowości 1,5"],
      ua: ["100 000+ завантажень за перший тиждень", "Середній час сесії 15 хвилин", "Вірусний коефіцієнт 1.5"],
    },
    images: ["/tap-to-earn-game-interface.jpg"],
  },
  {
    id: "betero",
    name: "Betero",
    description: {
      en: "Web3 iGaming platform with integrated sportbook and various game providers, extensive referral and bonus systems",
      pl: "Platforma iGaming Web3 ze zintegrowanym sportbookiem i różnymi dostawcami gier, rozbudowanymi systemami poleceń i bonusów",
      ua: "Web3 iGaming платформа з інтегрованим спортбуком та різними провайдерами ігор, розширеними реферальними та бонусними системами",
    },
    fullDescription: {
      en: "Betero is a comprehensive Web3 iGaming platform that combines sports betting with casino games. The platform features integration with multiple game providers, a sophisticated bonus system, and blockchain-based transparency.",
      pl: "Betero to kompleksowa platforma iGaming Web3, która łączy zakłady sportowe z grami kasynowymi. Platforma oferuje integrację z wieloma dostawcami gier, zaawansowany system bonusów i przejrzystość opartą na blockchain.",
      ua: "Betero - це комплексна Web3 iGaming платформа, яка поєднує спортивні ставки з казино іграми. Платформа включає інтеграцію з декількома провайдерами ігор, складну бонусну систему та прозорість на основі blockchain.",
    },
    tags: ["Web3", "React", "Node.js", "Gaming", "Blockchain"],
    featured: true,
    year: "2023-2024",
    role: "Full Stack Developer",
    company: "OmiSoft",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Web3", "Ethereum", "Redis", "Socket.io"],
    challenges: {
      en: [
        "Integrating multiple third-party game providers",
        "Building real-time sports betting system",
        "Implementing complex bonus rules engine",
        "Ensuring regulatory compliance",
      ],
      pl: [
        "Integracja wielu zewnętrznych dostawców gier",
        "Budowanie systemu zakładów sportowych w czasie rzeczywistym",
        "Implementacja złożonego silnika reguł bonusowych",
        "Zapewnienie zgodności z przepisami",
      ],
      ua: [
        "Інтеграція декількох сторонніх провайдерів ігор",
        "Побудова системи спортивних ставок у реальному часі",
        "Реалізація складного движка бонусних правил",
        "Забезпечення відповідності регуляторним вимогам",
      ],
    },
    solutions: {
      en: [
        "Created unified API layer for game provider integration",
        "Built event-driven architecture for live betting",
        "Developed flexible rules engine with admin configuration",
        "Implemented KYC and AML verification workflows",
      ],
      pl: [
        "Stworzono zunifikowaną warstwę API dla integracji dostawców gier",
        "Zbudowano architekturę opartą na zdarzeniach dla zakładów na żywo",
        "Opracowano elastyczny silnik reguł z konfiguracją administratora",
        "Zaimplementowano przepływy weryfikacji KYC i AML",
      ],
      ua: [
        "Створено уніфікований API шар для інтеграції провайдерів ігор",
        "Побудовано подієво-орієнтовану архітектуру для ставок у реальному часі",
        "Розроблено гнучкий движок правил з адмін-конфігурацією",
        "Реалізовано робочі процеси верифікації KYC та AML",
      ],
    },
    results: {
      en: [
        "Integrated 15+ game providers",
        "Processed 1M+ bets in first year",
        "Achieved $5M+ in total betting volume",
        "Maintained 99.95% platform uptime",
      ],
      pl: [
        "Zintegrowano ponad 15 dostawców gier",
        "Przetworzono ponad 1 milion zakładów w pierwszym roku",
        "Osiągnięto ponad 5 milionów USD całkowitego wolumenu zakładów",
        "Utrzymano 99,95% czasu pracy platformy",
      ],
      ua: [
        "Інтегровано 15+ провайдерів ігор",
        "Оброблено 1M+ ставок за перший рік",
        "Досягнуто $5M+ загального обсягу ставок",
        "Підтримано 99.95% часу роботи платформи",
      ],
    },
    images: ["/sports-betting-platform-dashboard.jpg"],
  },
]

export function getProject(id: string): Project | undefined {
  return projectsData.find((project) => project.id === id)
}

export function getFeaturedProjects(): Project[] {
  return projectsData.filter((project) => project.featured)
}
