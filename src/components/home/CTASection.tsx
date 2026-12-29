"use client";

import Link from "next/link";
import { FadeContent } from "@/components/shared/FadeContent";
import { ArrowRight, Send, Calculator, FileText } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

const cardIcons = [Calculator, FileText, Send];

interface CTASectionProps {
  locale: Locale;
}

export function CTASection({ locale }: CTASectionProps) {
  const t = getMessages(locale).ctaSection;
  const hrefs = [
    localizePath(locale, "/products"),
    localizePath(locale, "/blog"),
    localizePath(locale, "/contact"),
  ];

  return (
    <section className="section-defer relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0EA5E9]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <FadeContent>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {t.titleLead}{" "}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent">
                {t.titleAccent}
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/55 md:text-lg">
              {t.description}
            </p>
          </div>
        </FadeContent>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.cards.map((item, i) => {
            const Icon = cardIcons[i] || Send;
            const isPrimary = i === 2;
            return (
              <FadeContent key={item.title} delay={i * 0.12}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center backdrop-blur-sm md:p-8">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0EA5E9]/10">
                    <Icon
                      className="h-6 w-6 text-[#0EA5E9]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-white/55">
                    {item.desc}
                  </p>
                  <Link
                    href={hrefs[i]}
                    className={
                      isPrimary
                        ? "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        : "inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                    }
                  >
                    <span>{item.btn}</span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </FadeContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
