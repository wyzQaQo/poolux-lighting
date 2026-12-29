"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Menu,
  Send,
  MessageCircle,
  Waves,
  Droplets,
  Anchor,
  Globe,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  LOCALES,
  LOCALE_CONFIG,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  localizePath,
  parseLocalePath,
  type Locale,
} from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const t = getMessages(locale).nav;
  const { basePath } = parseLocalePath(pathname || "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const productCategories = [
    {
      title: t.categories["in-ground-pool-lights"].title,
      href: localizePath(locale, "/products/in-ground-pool-lights"),
      description: t.categories["in-ground-pool-lights"].description,
      icon: Waves,
    },
    {
      title: t.categories["fountain-water-feature-lights"].title,
      href: localizePath(locale, "/products/fountain-water-feature-lights"),
      description: t.categories["fountain-water-feature-lights"].description,
      icon: Droplets,
    },
    {
      title: t.categories["marine-saltwater-lights"].title,
      href: localizePath(locale, "/products/marine-saltwater-lights"),
      description: t.categories["marine-saltwater-lights"].description,
      icon: Anchor,
    },
  ];

  const homeHref = localizePath(locale, "/");
  const productsHref = localizePath(locale, "/products");
  const blogHref = localizePath(locale, "/blog");
  const aboutHref = localizePath(locale, "/about");
  const contactHref = localizePath(locale, "/contact");

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[#0A1628]/92 backdrop-blur-xl"
          : "bg-[#040D18]/70 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        {/* 品牌 Logo */}
        <Link href={homeHref} className="group flex shrink-0 items-center gap-2.5">
          <img
            src="/logo.svg"
            alt="Poolux Lighting logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg"
            data-site-logo
          />
          <span className="text-lg font-bold tracking-tight text-white">
            Pool<span className="text-[#0EA5E9]">ux</span>
          </span>
        </Link>

        {/* 桌面主导航 */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href={homeHref}
            className={cn(
              "inline-flex h-9 items-center rounded-md px-3 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white",
              basePath === "/" && "text-[#0EA5E9]"
            )}
          >
            {t.home}
          </Link>

          {/* 产品下拉菜单 */}
          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsMenuOpen((v) => !v)}
              aria-expanded={productsMenuOpen}
              className={cn(
                "inline-flex h-9 cursor-pointer items-center gap-1 rounded-md px-3 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white",
                basePath.startsWith("/products") && "text-[#0EA5E9]"
              )}
            >
              <span>{t.products}</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  productsMenuOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {productsMenuOpen && (
              <div className="absolute start-0 top-full pt-2">
                <div className="w-[380px] rounded-2xl border border-white/15 bg-[#0A1628]/98 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
                  <div className="grid gap-1">
                    {productCategories.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        onClick={() => setProductsMenuOpen(false)}
                        className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/5"
                      >
                        <cat.icon
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#0EA5E9]"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="text-sm font-medium text-white">
                            {cat.title}
                          </div>
                          <p className="mt-0.5 text-xs text-white/55">
                            {cat.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-white/10 pt-2">
                    <Link
                      href={productsHref}
                      onClick={() => setProductsMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#0EA5E9] transition-colors hover:bg-white/5"
                    >
                      <span>{t.viewAllProducts}</span>
                      <ArrowRight
                        className="h-4 w-4 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href={blogHref}
            className={cn(
              "inline-flex h-9 items-center rounded-md px-3 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white",
              basePath.startsWith("/blog") && "text-[#0EA5E9]"
            )}
          >
            {t.blog}
          </Link>
          <Link
            href={aboutHref}
            className={cn(
              "inline-flex h-9 items-center rounded-md px-3 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white",
              basePath === "/about" && "text-[#0EA5E9]"
            )}
          >
            {t.about}
          </Link>
          <Link
            href={contactHref}
            className={cn(
              "inline-flex h-9 items-center rounded-md px-3 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white",
              basePath === "/contact" && "text-[#0EA5E9]"
            )}
          >
            {t.contact}
          </Link>
        </nav>

        {/* 桌面右侧语言切换 + WhatsApp + RFQ */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {/* 顶部语种切换器（5 海外语种，无 zh） */}
          <div
            className="relative"
            onMouseEnter={() => setLangMenuOpen(true)}
            onMouseLeave={() => setLangMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-label={t.languageLabel}
              aria-expanded={langMenuOpen}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 text-xs font-medium text-white/85 transition-colors hover:border-[#0EA5E9]/40 hover:text-white"
            >
              <Globe className="h-3.5 w-3.5 text-[#0EA5E9]" aria-hidden="true" />
              <span>{LOCALE_CONFIG[locale].shortLabel}</span>
              <ChevronDown className="h-3 w-3 opacity-60" aria-hidden="true" />
            </button>
            {langMenuOpen && (
              <div className="absolute end-0 top-full pt-2">
                <div className="w-40 rounded-xl border border-white/15 bg-[#0A1628]/98 p-1.5 shadow-xl backdrop-blur-xl">
                  {LOCALES.map((loc) => {
                    const cfg = LOCALE_CONFIG[loc];
                    const targetHref = localizePath(loc, basePath);
                    return (
                      <Link
                        key={loc}
                        href={targetHref}
                        hrefLang={loc}
                        onClick={() => setLangMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors hover:bg-white/10",
                          loc === locale
                            ? "bg-[#0EA5E9]/15 font-semibold text-[#38BDF8]"
                            : "text-white/80"
                        )}
                      >
                        <span>{cfg.label}</span>
                        <span className="text-[10px] opacity-60">
                          {cfg.shortLabel}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white"
          >
            <MessageCircle
              className="h-3.5 w-3.5 text-[#34D399]"
              aria-hidden="true"
            />
            <span dir="ltr">{WHATSAPP_DISPLAY}</span>
          </a>

          <Link
            href={contactHref}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-3.5 text-xs font-semibold text-white shadow-md shadow-[#0EA5E9]/20 transition-opacity hover:opacity-90"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.quoteCta}</span>
          </Link>
        </div>

        {/* 移动端抽屉菜单 */}
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side={locale === "ar" ? "left" : "right"}
              className="border-white/10 bg-[#0A1628] text-white"
            >
              <div className="mt-8 flex flex-col gap-1">
                <Link
                  href={homeHref}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-base transition-colors hover:bg-white/5",
                    basePath === "/" && "text-[#0EA5E9]"
                  )}
                >
                  {t.home}
                </Link>

                <div className="py-1">
                  <span className="px-3 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
                    {t.products}
                  </span>
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <cat.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{cat.title}</span>
                    </Link>
                  ))}
                  <Link
                    href={productsHref}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#0EA5E9] hover:bg-white/5"
                  >
                    {t.viewAllProducts}
                  </Link>
                </div>

                {[
                  { label: t.blog, href: blogHref, active: basePath.startsWith("/blog") },
                  { label: t.about, href: aboutHref, active: basePath === "/about" },
                  { label: t.contact, href: contactHref, active: basePath === "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-base transition-colors hover:bg-white/5",
                      item.active && "text-[#0EA5E9]"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}

                {/* 移动端语言切换 */}
                <div className="mt-3 border-t border-white/10 pt-3">
                  <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-white/40">
                    {t.languageLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5 px-3">
                    {LOCALES.map((loc) => (
                      <Link
                        key={loc}
                        href={localizePath(loc, basePath)}
                        hrefLang={loc}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "rounded-md border px-2.5 py-1 text-xs font-medium",
                          loc === locale
                            ? "border-[#0EA5E9] bg-[#0EA5E9]/15 text-[#38BDF8]"
                            : "border-white/10 text-white/70 hover:bg-white/5"
                        )}
                      >
                        {LOCALE_CONFIG[loc].label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-2.5 text-sm font-medium text-[#34D399]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span dir="ltr">{WHATSAPP_DISPLAY}</span>
                  </a>
                  <Link
                    href={contactHref}
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.quoteCta}</span>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
