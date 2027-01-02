import Link from "next/link";
import { FadeContent } from "@/components/shared/FadeContent";
import { Shield, Cpu, Anchor, Wrench, Send } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { TrustLinkedText } from "@/components/shared/TrustLinkedText";

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const msg = getMessages(locale);
  const t = msg.pages.about;
  const vp = msg.valueProp;
  const icons = [Shield, Anchor, Cpu, Wrench];

  return (
    <div className="min-h-screen">
      <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeContent>
            <span className="mb-3 inline-block rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
              {t.badge}
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
              {t.title}{" "}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent">
                {t.accent}
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
              <TrustLinkedText paragraph="about.intro" locale={locale} text={msg.footer.brandDesc} />
            </p>
          </FadeContent>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {vp.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center"
              >
                <div
                  dir="ltr"
                  className="text-2xl font-bold text-[#38BDF8] md:text-3xl"
                >
                  {metric.value}
                </div>
                <div className="mt-1.5 text-xs text-white/60">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-defer py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="mb-8 text-2xl font-bold text-white md:text-3xl">
            {t.milestonesTitle}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {vp.pillars.map((pillar, i) => {
              const Icon = icons[i] || Shield;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0EA5E9]/10">
                    <Icon className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    <TrustLinkedText
                      paragraph={`about.pillar${i}`}
                      locale={locale}
                      text={pillar.description}
                    />
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <Shield className="mx-auto mb-4 h-10 w-10 text-[#38BDF8]" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-white">{t.qualityTitle}</h2>
          <p className="mt-4 text-white/60">
            <TrustLinkedText paragraph="about.qualityDesc" locale={locale} text={t.qualityDesc} />
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href={localizePath(locale, "/contact")}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-white"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{msg.productsUi.requestQuoteCta}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
