"use client"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { motion } from "framer-motion";
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { LanguageSwitcher } from "./language-switcher"
import { ThemeToggle } from "./theme-toggle"
import { useTranslations } from "@/lib/i18n/use-translations"
import type { Locale } from "@/lib/i18n/config"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes";

type NavItem = {
  href: string;
  label: string;
  isAnchor: boolean;
  path: string;
}

export const Navigation = () => {
  const t = useTranslations()
  const pathname = usePathname()
  const params = useParams()
  const { theme } = useTheme()
  const locale = (params?.locale as Locale) || "en"

  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false);

  const isHomePage = pathname === `/${locale}` || pathname === `/${locale}/`

  const navItems = [
    { href: `/${locale}`, label: t.nav.about, isAnchor: isHomePage, path: `/${locale}` },
    { href: `/${locale}/experience`, label: t.nav.experience, isAnchor: false, path: `/${locale}/experience` },
    { href: `/${locale}/projects`, label: t.nav.projects, isAnchor: false, path: `/${locale}/projects` },
    { href: `/${locale}/blog`, label: t.nav.blog, isAnchor: false, path: `/${locale}/blog` },
    { href: `/${locale}/services`, label: t.nav.services, isAnchor: false, path: `/${locale}/services` },
    { href: `/${locale}/contact`, label: t.nav.contact, isAnchor: false, path: `/${locale}/contact` },
  ] as NavItem[];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHashNavItemClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => (item: NavItem, callback?: () => void) => {
    if (item.isAnchor) {
      e.preventDefault()
      const id = item.href.split("#")[1]
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }

    callback?.();
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "nav-scrolled backdrop-blur-lg shadow-lg"
          : "nav-top"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent"
            >
              YS
            </motion.div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors ${
                  pathname === item.path
                    ? "nav-link-active"
                    : "nav-link"
                }`}
                onClick={(e) => handleHashNavItemClick(e)(item)}
              >
                {item.label}
                {pathname === item.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="cursor-pointer hover:text-indigo-600 hover:dark:text-indigo-400">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className={`w-[280px] sm:w-[320px] bg-white ${theme === "dark" && 'dark:bg-gray-900'}`}>
                <SheetTitle className="sr-only">{t.nav.title}</SheetTitle>
                <SheetDescription className="sr-only">{t.nav.description}</SheetDescription>
                <div className="flex flex-col gap-6 mt-8 ml-4">
                  <div className="flex flex-col gap-4">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`text-lg font-medium transition-colors ${
                          pathname === item.path
                            ? "text-primary"
                            : "text-foreground hover:text-primary"
                        }`}
                        onClick={(e) => handleHashNavItemClick(e)(item, () => setIsOpen(false))}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t">
                    <ThemeToggle />
                    <LanguageSwitcher />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}