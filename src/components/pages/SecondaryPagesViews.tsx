import Link from "next/link";
import { FadeContent } from "@/components/shared/FadeContent";
import {
  Cpu,
  Zap,
  TestTube,
  Shield,
  Package,
  Send,
  Microscope,
  Wrench,
  Droplets,
  CheckCircle2,
  Globe,
  Anchor,
  ClipboardCheck,
  FileText,
  BookOpen,
  FileSpreadsheet,
  Download,
  ArrowRight,
} from "lucide-react";
import { CONTACT_EMAIL, localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { TrustLinkedText } from "@/components/shared/TrustLinkedText";
import { RESOURCE_DOC_TARGETS } from "@/lib/internal-links-trust";

interface SecondaryViewProps {
  locale: Locale;
}

export function FactoryPageView({ locale }: SecondaryViewProps) {
  const t = getMessages(locale).pages.factory;

  const steps = [
    {
      icon: Cpu,
      title: "CNC SS316L Machining",
      desc: "Precision turning and milling of EN 1.4404 stainless steel housings, center nozzle bores, and swivel brackets.",
    },
    {
      icon: Zap,
      title: "Automated SMT & DMX512 Assembly",
      desc: "Surface-mount RGBW LED placement and ANSI E1.11 DMX512/RDM driver integration with AOI verification.",
    },
    {
      icon: TestTube,
      title: "Vacuum Resin Potting",
      desc: "Bubble-free vacuum polyurethane/epoxy encapsulation eliminating internal air cavities and lens fogging.",
    },
    {
      icon: Shield,
      title: "100% Pneumatic & 48h Pressure Testing",
      desc: "Every individual fixture undergoes submerged pneumatic leak screening and 48-hour pressure-chamber validation.",
    },
    {
      icon: Package,
      title: "Photometric & DMX Final QC",
      desc: "Lumen output verification, RDM/DMX channel addressing check, and export-grade protective packaging.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeContent>
            <span className="mb-3 inline-block rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
              {t.badge}
            </span>
            <h1 className="text-3xl font-bold text-white md:text-5xl">
              {t.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
              <TrustLinkedText paragraph="factory.desc" locale={locale} text={t.desc} />
            </p>
          </FadeContent>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="space-y-5">
            {steps.map((step, i) => (
              <FadeContent key={step.title} delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0EA5E9]/10">
                    <step.icon className="h-6 w-6 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      {step.title}
                    </h2>
                    <p className="mt-1 text-sm text-white/60">{step.desc}</p>
                  </div>
                </div>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <h2 className="text-2xl font-bold text-white">{t.ctaTitle}</h2>
          <p className="mt-3 text-white/60">
            <TrustLinkedText paragraph="factory.ctaDesc" locale={locale} text={t.ctaDesc} />
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href={localizePath(locale, "/contact")}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-white"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t.ctaBtn}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function QualityPageView({ locale }: SecondaryViewProps) {
  const t = getMessages(locale).pages.quality;

  const qcSteps = [
    {
      icon: Microscope,
      title: "Incoming SS316L & Component Verification",
      desc: "Alloy batch checking (EN 1.4404), FKM elastomer verification, and LED bin matching before assembly.",
    },
    {
      icon: Wrench,
      title: "In-Process Dimensional & Potting Gates",
      desc: "CNC thread and O-ring groove checks, SMT solder inspection, and vacuum potting cure verification.",
    },
    {
      icon: Droplets,
      title: "100% Pneumatic Air-Tightness Screening",
      desc: "Every assembled fixture is pressurized and checked under water to catch micro-leaks before curing final seals.",
    },
    {
      icon: Zap,
      title: "48-Hour Submerged Pressure Chamber",
      desc: "Continuous submersion at 2x rated operating depth with live electrical load monitoring.",
    },
    {
      icon: Shield,
      title: "ASTM B117 72-Hour Salt-Spray Validation",
      desc: "Marine and saltwater resort series are validated against neutral 5% NaCl salt-spray exposure.",
    },
    {
      icon: CheckCircle2,
      title: "Final DMX512 / RDM & Photometric Sign-Off",
      desc: "Channel response test, color uniformity inspection, and serial-numbered QA record prior to packing.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeContent>
            <span className="mb-3 inline-block rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#34D399]">
              {t.badge}
            </span>
            <h1 className="text-3xl font-bold text-white md:text-5xl">
              {t.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
              <TrustLinkedText paragraph="quality.desc" locale={locale} text={t.desc} />
            </p>
          </FadeContent>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="space-y-5">
            {qcSteps.map((step, i) => (
              <FadeContent key={step.title} delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/10">
                    <step.icon className="h-6 w-6 text-[#34D399]" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      {step.title}
                    </h2>
                    <p className="mt-1 text-sm text-white/60">{step.desc}</p>
                  </div>
                </div>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function CertificatesPageView({ locale }: SecondaryViewProps) {
  const msg = getMessages(locale);
  const t = msg.pages.certificates;
  const icons = [Droplets, Globe, Shield, Zap, Anchor, ClipboardCheck];

  return (
    <div className="min-h-screen">
      <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeContent>
            <span className="mb-3 inline-block rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
              {t.badge}
            </span>
            <h1 className="text-3xl font-bold text-white md:text-5xl">
              {t.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
              <TrustLinkedText paragraph="certificates.desc" locale={locale} text={t.desc} />
            </p>
          </FadeContent>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {msg.certifications.items.map((cert, i) => {
              const Icon = icons[i] || Shield;
              return (
                <div
                  key={cert.name}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"
                >
                  <Icon className="mb-4 h-8 w-8 text-[#38BDF8]" aria-hidden="true" />
                  <h2 dir="ltr" className="mb-2 text-lg font-semibold text-white">
                    {cert.name}
                  </h2>
                  <p className="text-sm text-white/60">
                    <TrustLinkedText paragraph={`cert${i}`} locale={locale} text={cert.desc} />
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-white/55">
              <TrustLinkedText
                paragraph="certificates.footerNote"
                locale={locale}
                text={t.footerNote}
              />{" "}
              <Link
                href={localizePath(locale, "/contact")}
                className="text-[#38BDF8] underline underline-offset-2"
              >
                {msg.nav.contact}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ResourcesPageView({ locale }: SecondaryViewProps) {
  const msg = getMessages(locale);
  const t = msg.pages.resources;

  const docs = [
    {
      icon: FileText,
      title: "IP68 SS316L Product Datasheets",
      desc: "Mechanical dimensions, photometric beam angles, salinity ratings, and cable pinouts.",
    },
    {
      icon: BookOpen,
      title: "Underwater Installation & Bonding Manuals",
      desc: "Flush-niche, nozzle center-bore, and coastal surface-mount installation procedures.",
    },
    {
      icon: FileSpreadsheet,
      title: "DMX512-A / RDM Channel & Addressing Guide",
      desc: "4-channel RGBW universe planning, RS-485 termination, and RDM parameter maps.",
    },
    {
      icon: Download,
      title: "12V/24V DC Transformer & AWG Drop Charts",
      desc: "Voltage-drop reference tables for pure copper underwater feeders.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeContent>
            <span className="mb-3 inline-block rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
              {t.badge}
            </span>
            <h1 className="text-3xl font-bold text-white md:text-5xl">
              {t.title}{" "}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent">
                {t.accent}
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
              <TrustLinkedText paragraph="resources.desc" locale={locale} text={t.desc} />
            </p>
          </FadeContent>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {docs.map((doc, i) => (
              <div
                key={doc.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"
              >
                <doc.icon className="mb-4 h-8 w-8 text-[#38BDF8]" aria-hidden="true" />
                <h2 className="mb-2 text-lg font-semibold text-white">
                  {doc.title}
                </h2>
                <p className="mb-5 text-sm text-white/60">{doc.desc}</p>
                <Link
                  href={localizePath(locale, RESOURCE_DOC_TARGETS[i] || "/products")}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  <span>{t.requestBtn}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center text-sm text-white/55">
            <TrustLinkedText
              paragraph="resources.footerNote"
              locale={locale}
              text={t.footerNote}
            />{" "}
            <Link
              href={localizePath(locale, "/contact")}
              className="text-[#38BDF8] underline underline-offset-2"
            >
              {msg.nav.contact}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyView({ locale }: SecondaryViewProps) {
  const msg = getMessages(locale);

  return (
    <div className="min-h-screen">
      <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h1 className="text-3xl font-bold text-white md:text-5xl">
            {msg.footer.privacy}
          </h1>
          <p className="mt-3 text-sm text-white/50">100poollight.com · 2026</p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-white/70 md:px-8">
          <p>
            Poolux Lighting collects only the project and contact information
            voluntarily submitted through our RFQ forms, email, or WhatsApp
            channels (name, company, work email, phone number, and project
            specifications).
          </p>
          <p>
            Submitted inquiry data is used strictly to prepare quotations,
            wiring diagrams, DMX512 layouts, and commercial order logistics. We
            do not sell or rent client contact records to third parties.
          </p>
          <p>
            To request data access or removal at any time, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              dir="ltr"
              className="text-[#38BDF8] underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

export function TermsOfServiceView({ locale }: SecondaryViewProps) {
  const msg = getMessages(locale);

  return (
    <div className="min-h-screen">
      <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h1 className="text-3xl font-bold text-white md:text-5xl">
            {msg.footer.terms}
          </h1>
          <p className="mt-3 text-sm text-white/50">100poollight.com · 2026</p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-white/70 md:px-8">
          <p>
            Commercial quotations for IP68 SS316L underwater LED fixtures are
            valid for 30 days from issue unless otherwise specified on the
            proforma invoice.
          </p>
          <p>
            Standard warranty coverage is 3 years for In-Ground and Marine Dock
            models and 5 years for Saltwater Resort, Marine Coastal, and DMX512
            Musical Fountain series under compliant 12V/24V DC SELV operation.
          </p>
          <p>
            For commercial order terms or warranty support, contact{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              dir="ltr"
              className="text-[#38BDF8] underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
