export interface BlogPost {
  id: string
  title: {
    en: string
    pl: string
    ua: string
  }
  excerpt: {
    en: string
    pl: string
    ua: string
  }
  content: {
    en: string
    pl: string
    ua: string
  }
  date: string
  tags: string[]
  readTime: number
  featured: boolean
}

export const blogPosts: BlogPost[] = [
  {
    id: "web3-integration",
    title: {
      en: "Building Web3 Applications with React",
      pl: "Tworzenie Aplikacji Web3 z React",
      ua: "Створення Web3 Додатків з React",
    },
    excerpt: {
      en: "Learn how to integrate blockchain functionality into modern React applications using wagmi and ethers.js",
      pl: "Dowiedz się, jak zintegrować funkcjonalność blockchain z nowoczesnymi aplikacjami React przy użyciu wagmi i ethers.js",
      ua: "Дізнайтеся, як інтегрувати функціональність blockchain у сучасні React додатки за допомогою wagmi та ethers.js",
    },
    content: {
      en: `# Building Web3 Applications with React

Web3 development has become increasingly important in modern web development. In this article, I'll share my experience building decentralized applications using React and various blockchain technologies.

## Getting Started with Web3

The first step in building Web3 applications is understanding the core concepts of blockchain technology and how it integrates with traditional web applications.

### Key Technologies

- **wagmi**: A collection of React Hooks for Ethereum
- **ethers.js**: A complete Ethereum library
- **Web3Modal**: Easy wallet connection

## Implementation

Here's a basic example of connecting to a wallet:

\`\`\`typescript
import { useAccount, useConnect } from 'wagmi'

function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  
  return (
    <div>
      {isConnected ? (
        <p>Connected: {address}</p>
      ) : (
        <button onClick={() => connect({ connector: connectors[0] })}>
          Connect Wallet
        </button>
      )}
    </div>
  )
}
\`\`\`

## Best Practices

1. Always handle wallet connection errors gracefully
2. Implement proper loading states
3. Use TypeScript for type safety
4. Test on testnets before mainnet deployment

## Conclusion

Building Web3 applications requires a solid understanding of both traditional web development and blockchain concepts. With the right tools and practices, you can create powerful decentralized applications.`,
      pl: `# Tworzenie Aplikacji Web3 z React

Rozwój Web3 stał się coraz ważniejszy w nowoczesnym web developmencie. W tym artykule podzielę się moim doświadczeniem w budowaniu zdecentralizowanych aplikacji przy użyciu React i różnych technologii blockchain.

## Rozpoczęcie z Web3

Pierwszym krokiem w budowaniu aplikacji Web3 jest zrozumienie podstawowych konceptów technologii blockchain i jak integruje się ona z tradycyjnymi aplikacjami webowymi.

### Kluczowe Technologie

- **wagmi**: Kolekcja React Hooks dla Ethereum
- **ethers.js**: Kompletna biblioteka Ethereum
- **Web3Modal**: Łatwe połączenie z portfelem

## Implementacja

Oto podstawowy przykład połączenia z portfelem:

\`\`\`typescript
import { useAccount, useConnect } from 'wagmi'

function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  
  return (
    <div>
      {isConnected ? (
        <p>Połączono: {address}</p>
      ) : (
        <button onClick={() => connect({ connector: connectors[0] })}>
          Połącz Portfel
        </button>
      )}
    </div>
  )
}
\`\`\`

## Najlepsze Praktyki

1. Zawsze obsługuj błędy połączenia portfela w sposób elegancki
2. Implementuj odpowiednie stany ładowania
3. Używaj TypeScript dla bezpieczeństwa typów
4. Testuj na testnetach przed wdrożeniem na mainnet

## Podsumowanie

Budowanie aplikacji Web3 wymaga solidnego zrozumienia zarówno tradycyjnego web developmentu, jak i konceptów blockchain. Z odpowiednimi narzędziami i praktykami możesz tworzyć potężne zdecentralizowane aplikacje.`,
      ua: `# Створення Web3 Додатків з React

Розробка Web3 стала все більш важливою в сучасній веб-розробці. У цій статті я поділюся своїм досвідом створення децентралізованих додатків за допомогою React та різних blockchain технологій.

## Початок роботи з Web3

Перший крок у створенні Web3 додатків - це розуміння основних концепцій blockchain технології та як вона інтегрується з традиційними веб-додатками.

### Ключові Технології

- **wagmi**: Колекція React Hooks для Ethereum
- **ethers.js**: Повна бібліотека Ethereum
- **Web3Modal**: Легке підключення гаманця

## Реалізація

Ось базовий приклад підключення до гаманця:

\`\`\`typescript
import { useAccount, useConnect } from 'wagmi'

function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  
  return (
    <div>
      {isConnected ? (
        <p>Підключено: {address}</p>
      ) : (
        <button onClick={() => connect({ connector: connectors[0] })}>
          Підключити Гаманець
        </button>
      )}
    </div>
  )
}
\`\`\`

## Найкращі Практики

1. Завжди обробляйте помилки підключення гаманця коректно
2. Реалізуйте відповідні стани завантаження
3. Використовуйте TypeScript для безпеки типів
4. Тестуйте на тестових мережах перед розгортанням на mainnet

## Висновок

Створення Web3 додатків вимагає глибокого розуміння як традиційної веб-розробки, так і концепцій blockchain. З правильними інструментами та практиками ви можете створювати потужні децентралізовані додатки.`,
    },
    date: "2024-12-15",
    tags: ["Web3", "React", "Blockchain", "Ethereum"],
    readTime: 8,
    featured: true,
  },
  {
    id: "performance-optimization",
    title: {
      en: "Performance Optimization in Next.js",
      pl: "Optymalizacja Wydajności w Next.js",
      ua: "Оптимізація Продуктивності в Next.js",
    },
    excerpt: {
      en: "Best practices for optimizing Next.js applications for production environments",
      pl: "Najlepsze praktyki optymalizacji aplikacji Next.js dla środowisk produkcyjnych",
      ua: "Найкращі практики оптимізації Next.js додатків для продакшн середовищ",
    },
    content: {
      en: `# Performance Optimization in Next.js

Performance is crucial for user experience and SEO. Here are the key strategies I use to optimize Next.js applications.

## Image Optimization

Next.js provides built-in image optimization through the Image component:

\`\`\`typescript
import Image from 'next/image'

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority
/>
\`\`\`

## Code Splitting

Use dynamic imports for components that aren't needed immediately:

\`\`\`typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>
})
\`\`\`

## Caching Strategies

Implement proper caching for API routes and static content to reduce server load and improve response times.

## Conclusion

These optimization techniques can significantly improve your Next.js application's performance.`,
      pl: `# Optymalizacja Wydajności w Next.js

Wydajność jest kluczowa dla doświadczenia użytkownika i SEO. Oto kluczowe strategie, których używam do optymalizacji aplikacji Next.js.

## Optymalizacja Obrazów

Next.js zapewnia wbudowaną optymalizację obrazów przez komponent Image:

\`\`\`typescript
import Image from 'next/image'

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority
/>
\`\`\`

## Podział Kodu

Używaj dynamicznych importów dla komponentów, które nie są potrzebne natychmiast:

\`\`\`typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Ładowanie...</p>
})
\`\`\`

## Strategie Cachowania

Implementuj odpowiednie cachowanie dla tras API i treści statycznych, aby zmniejszyć obciążenie serwera i poprawić czasy odpowiedzi.

## Podsumowanie

Te techniki optymalizacji mogą znacząco poprawić wydajność Twojej aplikacji Next.js.`,
      ua: `# Оптимізація Продуктивності в Next.js

Продуктивність є критично важливою для користувацького досвіду та SEO. Ось ключові стратегії, які я використовую для оптимізації Next.js додатків.

## Оптимізація Зображень

Next.js надає вбудовану оптимізацію зображень через компонент Image:

\`\`\`typescript
import Image from 'next/image'

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority
/>
\`\`\`

## Розділення Коду

Використовуйте динамічні імпорти для компонентів, які не потрібні негайно:

\`\`\`typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Завантаження...</p>
})
\`\`\`

## Стратегії Кешування

Реалізуйте правильне кешування для API маршрутів та статичного контенту, щоб зменшити навантаження на сервер та покращити час відповіді.

## Висновок

Ці техніки оптимізації можуть значно покращити продуктивність вашого Next.js додатку.`,
    },
    date: "2024-11-20",
    tags: ["Next.js", "Performance", "React", "Optimization"],
    readTime: 6,
    featured: true,
  },
  {
    id: "nodejs-best-practices",
    title: {
      en: "Node.js Best Practices for 2024",
      pl: "Najlepsze Praktyki Node.js na 2024",
      ua: "Найкращі Практики Node.js на 2024",
    },
    excerpt: {
      en: "Essential patterns and practices for building scalable Node.js applications",
      pl: "Niezbędne wzorce i praktyki do budowania skalowalnych aplikacji Node.js",
      ua: "Основні патерни та практики для створення масштабованих Node.js додатків",
    },
    content: {
      en: `# Node.js Best Practices for 2024

Building scalable and maintainable Node.js applications requires following established best practices.

## Error Handling

Always use proper error handling:

\`\`\`typescript
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})
\`\`\`

## Environment Variables

Use environment variables for configuration:

\`\`\`typescript
const port = process.env.PORT || 3000
const dbUrl = process.env.DATABASE_URL
\`\`\`

## Security

Implement security best practices like helmet, rate limiting, and input validation.

## Conclusion

Following these practices will help you build robust Node.js applications.`,
      pl: `# Najlepsze Praktyki Node.js na 2024

Budowanie skalowalnych i łatwych w utrzymaniu aplikacji Node.js wymaga przestrzegania ustalonych najlepszych praktyk.

## Obsługa Błędów

Zawsze używaj odpowiedniej obsługi błędów:

\`\`\`typescript
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Coś poszło nie tak!')
})
\`\`\`

## Zmienne Środowiskowe

Używaj zmiennych środowiskowych do konfiguracji:

\`\`\`typescript
const port = process.env.PORT || 3000
const dbUrl = process.env.DATABASE_URL
\`\`\`

## Bezpieczeństwo

Implementuj najlepsze praktyki bezpieczeństwa jak helmet, rate limiting i walidacja danych wejściowych.

## Podsumowanie

Przestrzeganie tych praktyk pomoże Ci budować solidne aplikacje Node.js.`,
      ua: `# Найкращі Практики Node.js на 2024

Створення масштабованих та легких у підтримці Node.js додатків вимагає дотримання встановлених найкращих практик.

## Обробка Помилок

Завжди використовуйте правильну обробку помилок:

\`\`\`typescript
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Щось пішло не так!')
})
\`\`\`

## Змінні Середовища

Використовуйте змінні середовища для конфігурації:

\`\`\`typescript
const port = process.env.PORT || 3000
const dbUrl = process.env.DATABASE_URL
\`\`\`

## Безпека

Реалізуйте найкращі практики безпеки, такі як helmet, rate limiting та валідація вхідних даних.

## Висновок

Дотримання цих практик допоможе вам створювати надійні Node.js додатки.`,
    },
    date: "2024-10-10",
    tags: ["Node.js", "Backend", "Best Practices", "JavaScript"],
    readTime: 7,
    featured: false,
  },
  {
    id: "typescript-advanced",
    title: {
      en: "Advanced TypeScript Patterns",
      pl: "Zaawansowane Wzorce TypeScript",
      ua: "Просунуті Патерни TypeScript",
    },
    excerpt: {
      en: "Deep dive into advanced TypeScript patterns for better type safety",
      pl: "Głębokie zanurzenie w zaawansowane wzorce TypeScript dla lepszego bezpieczeństwa typów",
      ua: "Глибоке занурення в просунуті патерни TypeScript для кращої безпеки типів",
    },
    content: {
      en: `# Advanced TypeScript Patterns

TypeScript provides powerful type system features that can help you write safer code.

## Generic Constraints

Use generic constraints to create flexible yet type-safe functions:

\`\`\`typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
\`\`\`

## Utility Types

Leverage built-in utility types like Partial, Pick, and Omit.

## Conclusion

Mastering these patterns will improve your TypeScript code quality.`,
      pl: `# Zaawansowane Wzorce TypeScript

TypeScript zapewnia potężne funkcje systemu typów, które mogą pomóc w pisaniu bezpieczniejszego kodu.

## Ograniczenia Generyczne

Używaj ograniczeń generycznych do tworzenia elastycznych, ale bezpiecznych typowo funkcji:

\`\`\`typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
\`\`\`

## Typy Narzędziowe

Wykorzystuj wbudowane typy narzędziowe jak Partial, Pick i Omit.

## Podsumowanie

Opanowanie tych wzorców poprawi jakość Twojego kodu TypeScript.`,
      ua: `# Просунуті Патерни TypeScript

TypeScript надає потужні можливості системи типів, які можуть допомогти вам писати безпечніший код.

## Обмеження Дженериків

Використовуйте обмеження дженериків для створення гнучких, але типобезпечних функцій:

\`\`\`typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
\`\`\`

## Утилітні Типи

Використовуйте вбудовані утилітні типи, такі як Partial, Pick та Omit.

## Висновок

Опанування цих патернів покращить якість вашого TypeScript коду.`,
    },
    date: "2024-09-05",
    tags: ["TypeScript", "JavaScript", "Programming", "Best Practices"],
    readTime: 5,
    featured: false,
  },
]

export function getBlogPost(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id)
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured)
}
