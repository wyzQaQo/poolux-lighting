import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeContent } from "@/components/shared/FadeContent";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Waves, Droplets, Anchor, ArrowRight } from "lucide-react";
import { getCategories } from "@/lib/data";
import { localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

const categoryIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Waves,
  Droplets,
  Anchor,
};

interface ProductGridProps {
  locale: Locale;
}

export function ProductGrid({ locale }: ProductGridProps) {
  const categories = getCategories(locale);
  const t = getMessages(locale).categoriesSection;

  return (
    <section className="section-defer py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          label={t.label}
          title={t.title}
          description={t.description}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((cat, i) => {
            const IconComponent = categoryIcons[cat.icon] || Waves;

            return (
              <FadeContent key={cat.slug} delay={i * 0.12}>
                <SpotlightCard
                  className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"
                  spotlightColor={
                    cat.slug === "marine-saltwater-lights"
                      ? "rgba(6, 182, 212, 0.15)"
                      : cat.slug === "fountain-water-feature-lights"
                      ? "rgba(139, 92, 246, 0.15)"
                      : "rgba(14, 165, 233, 0.15)"
                  }
                >
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                      <IconComponent
                        className="h-7 w-7 text-[#0EA5E9]"
                      />
                    </div>

                    <h3 className="mb-2 text-xl font-semibold text-white">
                      {cat.name}
                    </h3>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-white/55">
                      {cat.description}
                    </p>

                    <Link
                      href={localizePath(locale, `/products/${cat.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] transition-colors hover:text-white"
                    >
                      <span>
                        {t.browsePrefix} {cat.name}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </SpotlightCard>
              </FadeContent>
            );
          })}
        </div>

        <FadeContent className="mt-10 text-center">
          <Link
            href={localizePath(locale, "/products")}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            <span>{t.viewAllCta}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </FadeContent>
      </div>
    </section>
  );
}
