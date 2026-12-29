import Link from "next/link";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { ProductImage } from "@/components/products/ProductImage";
import { ArrowRight, Shield, Zap, Droplets } from "lucide-react";
import type { Product } from "@/lib/types";
import { localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface ProductCardProps {
  product: Product;
  locale?: Locale;
}

export function ProductCard({ product, locale = "en" }: ProductCardProps) {
  const ui = getMessages(locale).productsUi;

  return (
    <div className="card-container h-full">
      <SpotlightCard className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] transition-all hover:border-[#0EA5E9]/30">
        <Link
          href={localizePath(locale, `/products/${product.slug}`)}
          className="flex h-full flex-col p-6"
        >
          {/* 全产品真实工业实拍主图 + 100% 语义化 alt */}
          <div className="relative mb-4 aspect-square overflow-hidden rounded-xl border border-white/10 bg-white">
            <ProductImage
              src={product.images[0]}
              alt={product.imageAlts[0] || `${product.name} IP68 SS316L LED`}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {product.badgeText && (
              <span className="absolute start-3 top-3 rounded-full border border-[#0EA5E9]/40 bg-[#040D18]/85 px-2.5 py-1 text-[10px] font-semibold text-[#38BDF8] backdrop-blur-sm">
                {product.badgeText}
              </span>
            )}
          </div>

          {/* 关键工程规格标签 */}
          <div className="mb-3 flex flex-wrap gap-1.5" dir="ltr">
            <Badge
              variant="secondary"
              className="border-[#0EA5E9]/25 bg-[#0EA5E9]/10 text-[11px] text-[#38BDF8]"
            >
              {product.specs.voltage}
            </Badge>
            <Badge
              variant="secondary"
              className="border-[#10B981]/25 bg-[#10B981]/10 text-[11px] text-[#34D399]"
            >
              {product.specs.ipRating}
            </Badge>
            <Badge
              variant="secondary"
              className="border-white/10 bg-white/5 text-[11px] text-white/70"
            >
              {product.specs.material}
            </Badge>
          </div>

          <h3 className="mb-1 text-lg font-semibold text-white transition-colors group-hover:text-[#38BDF8]">
            {product.name}
          </h3>
          <p className="mb-4 text-xs leading-relaxed text-[#38BDF8]/85">
            {product.tagline}
          </p>

          <div className="mb-4 flex-1 space-y-2">
            <div
              dir="ltr"
              className="card-spec-row flex items-center gap-2 text-sm text-white/60"
            >
              <span className="inline-flex items-center gap-2">
                <Zap
                  className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9]/70"
                  aria-hidden="true"
                />
                {product.specs.wattage}W · {product.specs.lumenOutput} lm ·{" "}
                {product.specs.beamAngle}°
              </span>
            </div>
            <div
              dir="ltr"
              className="card-spec-row flex items-center gap-2 text-sm text-white/60"
            >
              <span className="inline-flex items-center gap-2">
                <Droplets
                  className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9]/70"
                  aria-hidden="true"
                />
                {product.specs.ipRating} · {product.specs.controlProtocol}
              </span>
            </div>
            <div className="card-spec-row flex items-center gap-2 text-sm text-white/60">
              <span className="inline-flex items-center gap-2">
                <Shield
                  className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9]/70"
                  aria-hidden="true"
                />
                <span dir="ltr">{product.specs.warranty}</span> {ui.warrantyLabel} ·{" "}
                <span dir="ltr">{product.specs.lifespan}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span dir="ltr" className="text-xs text-white/45">
              {product.specs.certifications.slice(0, 3).join(" · ")}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-[#38BDF8]">
              <span>{ui.detailsLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </SpotlightCard>
    </div>
  );
}
