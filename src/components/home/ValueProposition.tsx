"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeContent } from "@/components/shared/FadeContent";
import { Shield, Cpu, Anchor, Wrench } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

const pillarIcons = [Shield, Anchor, Cpu, Wrench];

interface ValuePropositionProps {
  locale: Locale;
}

export function ValueProposition({ locale }: ValuePropositionProps) {
  const t = getMessages(locale).valueProp;

  return (
    <section className="section-defer py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          label={t.label}
          title={t.title}
          description={t.description}
        />

        {/* 可核验工程指标（不编造未证实工厂面积或虚假产能） */}
        <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.metrics.map((metric) => (
            <FadeContent key={metric.label}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center backdrop-blur-sm">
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
            </FadeContent>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {t.pillars.map((item, i) => {
            const Icon = pillarIcons[i] || Shield;
            return (
              <FadeContent key={item.title} delay={i * 0.1}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-[#0EA5E9]/25 hover:bg-white/[0.04] md:p-8">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0EA5E9]/10">
                    <Icon
                      className="h-6 w-6 text-[#0EA5E9]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/55">
                    {item.description}
                  </p>
                </div>
              </FadeContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
