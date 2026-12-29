"use client";

import { motion } from "motion/react";
import {
  ShieldCheck,
  Globe,
  Zap,
  Droplets,
  Anchor,
  ClipboardCheck,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

const certIcons = [Droplets, Globe, ShieldCheck, Zap, Anchor, ClipboardCheck];

interface CertificationsBarProps {
  locale: Locale;
}

export function CertificationsBar({ locale }: CertificationsBarProps) {
  const t = getMessages(locale).certifications;

  return (
    <section className="border-y border-white/10 bg-white/[0.02] py-8">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#38BDF8]"
        >
          {t.eyebrow}
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {t.items.map((cert, i) => {
            const Icon = certIcons[i] || ShieldCheck;
            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative flex flex-col items-center gap-2"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition-all group-hover:border-[#0EA5E9]/35 group-hover:bg-[#0EA5E9]/10">
                  <Icon
                    className="h-6 w-6 text-white/60 transition-colors group-hover:text-[#38BDF8]"
                    aria-hidden="true"
                  />
                </div>
                <span dir="ltr" className="text-xs font-bold text-white/85">
                  {cert.name}
                </span>
                <div className="pointer-events-none absolute -bottom-12 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#0A1628] px-3 py-1.5 text-[11px] text-white/75 opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
                  {cert.desc}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
