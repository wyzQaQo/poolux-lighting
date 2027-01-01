import Script from "next/script";
import { FadeContent } from "@/components/shared/FadeContent";
import { ContactForm } from "@/components/shared/ContactForm";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { generateFAQSchema } from "@/components/layout/SEO";
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  type Locale,
} from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface ContactPageViewProps {
  locale: Locale;
}

export function ContactPageView({ locale }: ContactPageViewProps) {
  const msg = getMessages(locale);
  const t = msg.pages.contact;

  const faqs = [
    {
      question:
        locale === "es"
          ? "¿En cuánto tiempo responde el equipo técnico de Poolux?"
          : locale === "fr"
          ? "Sous quel délai l'équipe technique Poolux répond-elle\u202F?"
          : locale === "de"
          ? "Wie schnell antwortet das Poolux-Technikteam auf Anfragen?"
          : locale === "ar"
          ? "كم يستغرق رد الفريق الهندسي في Poolux على طلبات عروض الأسعار؟"
          : "How quickly does the Poolux engineering team respond to RFQs?",
      answer:
        locale === "es"
          ? `Respondemos en menos de 24 horas hábiles por correo (${CONTACT_EMAIL}) o atención directa en WhatsApp (${WHATSAPP_DISPLAY}).`
          : locale === "fr"
          ? `Nous répondons sous 24 heures ouvrées par courriel (${CONTACT_EMAIL}) ou sur WhatsApp (${WHATSAPP_DISPLAY}).`
          : locale === "de"
          ? `Wir antworten innerhalb von 24 Stunden per E-Mail (${CONTACT_EMAIL}) oder direkt über WhatsApp (${WHATSAPP_DISPLAY}).`
          : locale === "ar"
          ? `يرد فريقنا الهندسي خلال 24 ساعة عبر البريد (${CONTACT_EMAIL}) أو واتساب (${WHATSAPP_DISPLAY}).`
          : `Our engineering desk responds within 24 hours via email (${CONTACT_EMAIL}) or WhatsApp (${WHATSAPP_DISPLAY}), including transformer sizing and wiring diagrams.`,
    },
  ];

  const channels = [
    {
      icon: Mail,
      label: t.emailLabel,
      value: CONTACT_EMAIL,
      href: `mailto:${CONTACT_EMAIL}`,
      ltr: true,
    },
    {
      icon: MessageCircle,
      label: t.whatsappLabel,
      value: WHATSAPP_DISPLAY,
      href: WHATSAPP_URL,
      ltr: true,
    },
    {
      icon: MapPin,
      label: t.locationLabel,
      value: "Zhongshan, Guangdong, China — Global OEM & Export Dispatch",
      href: undefined,
      ltr: false,
    },
    {
      icon: Clock,
      label: t.hoursLabel,
      value: t.hoursValue,
      href: undefined,
      ltr: false,
    },
  ];

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }}
      />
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
                {t.desc}
              </p>
            </FadeContent>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid gap-12 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <FadeContent>
                  <h2 className="mb-6 text-xl font-semibold text-white">
                    {t.infoTitle}
                  </h2>
                  <div className="space-y-4">
                    {channels.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4"
                      >
                        <item.icon
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-xs text-white/45">{item.label}</p>
                          {item.href ? (
                            <a
                              href={item.href}
                              dir={item.ltr ? "ltr" : undefined}
                              className="inline-block text-sm font-medium text-white hover:text-[#38BDF8]"
                              target={
                                item.href.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                item.href.startsWith("http")
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-white">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-2xl border border-[#10B981]/25 bg-[#10B981]/10 p-6">
                    <h3 className="text-sm font-semibold text-[#34D399]">
                      {t.urgentTitle}
                    </h3>
                    <p className="mt-2 text-sm text-white/70">{t.urgentDesc}</p>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t.whatsappAction}</span>
                    </a>
                  </div>
                </FadeContent>
              </div>

              <div className="lg:col-span-3">
                <FadeContent direction="right">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                    <h2 className="mb-6 text-xl font-semibold text-white">
                      {msg.form.title}
                    </h2>
                    <ContactForm locale={locale} />
                  </div>
                </FadeContent>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
