import Link from "next/link";
import { Mail, MessageCircle, Send, X } from "lucide-react";
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  localizePath,
  type Locale,
} from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface QuickInquiryPopoverProps {
  locale: Locale;
}

/**
 * 原生 HTML popover="auto" 右下角快捷询盘卡片（Modern Web Guidance 特性，零额外状态库）
 */
export function QuickInquiryPopover({ locale }: QuickInquiryPopoverProps) {
  const t = getMessages(locale).quickInquiry;
  const contactHref = localizePath(locale, "/contact");
  const popoverId = "poolux-quick-inquiry";

  return (
    <div className="fixed bottom-5 end-5 z-50">
      <button
        type="button"
        {...({ popovertarget: popoverId, popovertargetaction: "toggle" } as Record<
          string,
          string
        >)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-[#0EA5E9]/30 transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
        aria-label={t.triggerLabel}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>{t.triggerLabel}</span>
      </button>

      <div
        id={popoverId}
        {...({ popover: "auto" } as Record<string, string>)}
        className="quick-inquiry-popover w-80 rounded-2xl border border-white/15 bg-[#0A1628]/95 p-5 text-white shadow-2xl shadow-black/60 backdrop-blur-xl"
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-white">{t.title}</h3>
            <p className="mt-0.5 text-xs leading-relaxed text-white/60">
              {t.subtitle}
            </p>
          </div>
          <button
            type="button"
            {...({
              popovertarget: popoverId,
              popovertargetaction: "hide",
            } as Record<string, string>)}
            aria-label={t.closeLabel}
            className="rounded-lg p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-2.5">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-start transition-colors hover:border-[#0EA5E9]/40 hover:bg-[#0EA5E9]/10"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0EA5E9]/15 text-[#38BDF8]">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] text-white/50">{t.emailLabel}</div>
              <div dir="ltr" className="truncate text-xs font-semibold text-white">
                {CONTACT_EMAIL}
              </div>
            </div>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 p-3 text-start transition-colors hover:border-[#10B981]/50 hover:bg-[#10B981]/20"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/20 text-[#34D399]">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] text-white/60">{t.whatsappLabel}</div>
              <div dir="ltr" className="text-xs font-semibold text-white">
                {WHATSAPP_DISPLAY}
              </div>
            </div>
          </a>

          <Link
            href={contactHref}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.formCta}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
