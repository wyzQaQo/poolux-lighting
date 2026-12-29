"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface ContactFormProps {
  locale?: Locale;
}

/**
 * 商业询盘表单：应用 Modern Web Guidance 的 :user-invalid / :has(:user-invalid) 延迟校验与 textarea 自动伸缩
 */
export function ContactForm({ locale = "en" }: ContactFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const t = getMessages(locale).form;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/15">
          <CheckCircle2 className="h-8 w-8 text-[#34D399]" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-semibold text-white">{t.successTitle}</h3>
        <p className="mt-2 max-w-md text-sm text-white/65">{t.successDesc}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="mwg-field space-y-2">
          <Label htmlFor="rfq-name" className="text-white/80">
            {t.name}
          </Label>
          <Input
            id="rfq-name"
            name="name"
            autoComplete="name"
            required
            placeholder={t.namePlaceholder}
            className="border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-[#0EA5E9]/60"
          />
          <p className="mwg-error-hint text-xs text-rose-400">
            {t.requiredHint}
          </p>
        </div>

        <div className="mwg-field space-y-2">
          <Label htmlFor="rfq-company" className="text-white/80">
            {t.company}
          </Label>
          <Input
            id="rfq-company"
            name="organization"
            autoComplete="organization"
            required
            placeholder={t.companyPlaceholder}
            className="border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-[#0EA5E9]/60"
          />
          <p className="mwg-error-hint text-xs text-rose-400">
            {t.requiredHint}
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="mwg-field space-y-2">
          <Label htmlFor="rfq-email" className="text-white/80">
            {t.email}
          </Label>
          <Input
            id="rfq-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={t.emailPlaceholder}
            className="border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-[#0EA5E9]/60"
          />
          <p className="mwg-error-hint text-xs text-rose-400">{t.emailHint}</p>
        </div>

        <div className="mwg-field space-y-2">
          <Label htmlFor="rfq-phone" className="text-white/80">
            {t.phone}
          </Label>
          <Input
            id="rfq-phone"
            name="tel"
            type="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder={t.phonePlaceholder}
            className="border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-[#0EA5E9]/60"
          />
        </div>
      </div>

      <div className="mwg-field space-y-2">
        <Label htmlFor="rfq-product" className="text-white/80">
          {t.product}
        </Label>
        <Input
          id="rfq-product"
          name="product"
          placeholder={t.productPlaceholder}
          className="border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-[#0EA5E9]/60"
        />
      </div>

      <div className="mwg-field space-y-2">
        <Label htmlFor="rfq-message" className="text-white/80">
          {t.message}
        </Label>
        <Textarea
          id="rfq-message"
          name="message"
          required
          rows={4}
          placeholder={t.messagePlaceholder}
          className="border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-[#0EA5E9]/60"
        />
        <p className="mwg-error-hint text-xs text-rose-400">{t.requiredHint}</p>
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="h-11 w-full bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] text-sm font-semibold text-white hover:opacity-90"
      >
        {submitting ? (
          <>
            <Loader2 className="me-2 h-4 w-4 animate-spin" aria-hidden="true" />
            {t.submitting}
          </>
        ) : (
          <>
            <Send className="me-2 h-4 w-4" aria-hidden="true" />
            {t.submit}
          </>
        )}
      </Button>
    </form>
  );
}
