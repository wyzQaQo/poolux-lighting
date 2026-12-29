"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MessageCircle, MapPin, ArrowRight, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  localizePath,
  type Locale,
} from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");
  const t = getMessages(locale).footer;

  const footerColumns = [
    {
      title: t.productsTitle,
      links: [
        { label: t.links.inGround, href: localizePath(locale, "/products/in-ground-pool-lights") },
        { label: t.links.fountain, href: localizePath(locale, "/products/fountain-water-feature-lights") },
        { label: t.links.marine, href: localizePath(locale, "/products/marine-saltwater-lights") },
        { label: t.links.allProducts, href: localizePath(locale, "/products") },
      ],
    },
    {
      title: t.resourcesTitle,
      links: [
        { label: t.links.blog, href: localizePath(locale, "/blog") },
        { label: t.links.wiring, href: localizePath(locale, "/resources") },
        { label: t.links.guides, href: localizePath(locale, "/resources") },
        { label: t.links.certs, href: localizePath(locale, "/certificates") },
      ],
    },
    {
      title: t.companyTitle,
      links: [
        { label: t.links.about, href: localizePath(locale, "/about") },
        { label: t.links.factory, href: localizePath(locale, "/factory") },
        { label: t.links.quality, href: localizePath(locale, "/quality") },
        { label: t.links.contact, href: localizePath(locale, "/contact") },
      ],
    },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="section-defer border-t border-white/10 bg-[#060E1A]">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* 品牌与统一海外联络方式 */}
          <div className="lg:col-span-2">
            <Link
              href={localizePath(locale, "/")}
              className="mb-4 inline-flex items-center gap-2.5"
            >
              <img
                src="/logo.svg"
                alt="Poolux Lighting logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg"
              />
              <span className="text-lg font-bold tracking-tight text-white">
                Pool<span className="text-[#0EA5E9]">ux</span>
              </span>
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/55">
              {t.brandDesc}
            </p>
            <div className="space-y-2.5 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#0EA5E9]" aria-hidden="true" />
                <span>Zhongshan, Guangdong, China</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#0EA5E9]" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  dir="ltr"
                  className="transition-colors hover:text-white"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>
          </div>

          {/* 链接栏 */}
          {footerColumns.map((section) => (
            <div key={section.title}>
              <h4 className="mb-4 text-sm font-semibold tracking-wide text-white uppercase">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={`${section.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/55 transition-colors hover:text-[#0EA5E9]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 技术简报订阅 */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h4 className="text-lg font-semibold text-white">
                {t.newsletterTitle}
              </h4>
              <p className="mt-1 text-sm text-white/55">{t.newsletterDesc}</p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex min-w-0 gap-2 md:w-96"
            >
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.newsletterPlaceholder}
                aria-label={t.newsletterTitle}
                className="border-white/10 bg-white/5 text-white placeholder:text-white/35"
              />
              <Button
                type="submit"
                aria-label={t.newsletterDone}
                className="shrink-0 bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] text-white"
              >
                {subscribed ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                )}
              </Button>
            </form>
          </div>
        </div>

        {/* 底部版权与法律链接 */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-white/45">
            &copy; {new Date().getFullYear()} {t.rights}
          </p>
          <div className="flex gap-6">
            <Link
              href={localizePath(locale, "/privacy-policy")}
              className="text-xs text-white/45 transition-colors hover:text-white/75"
            >
              {t.privacy}
            </Link>
            <Link
              href={localizePath(locale, "/terms-of-service")}
              className="text-xs text-white/45 transition-colors hover:text-white/75"
            >
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
