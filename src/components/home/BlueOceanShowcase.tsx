import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeContent } from "@/components/shared/FadeContent";
import { ProductCard } from "@/components/products/ProductCard";
import { ArrowRight, Sparkles } from "lucide-react";
import { getBlueOceanProducts } from "@/lib/data";
import { localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface BlueOceanShowcaseProps {
  locale: Locale;
}

/**
 * 蓝海垂直扩品专区：海水度假村 316L 不锈钢 IP68 DMX512 音乐喷泉与盐水泳池灯（3 款工程 SKU + 选型指南）
 */
export function BlueOceanShowcase({ locale }: BlueOceanShowcaseProps) {
  const t = getMessages(locale).blueOcean;
  const products = getBlueOceanProducts(locale);

  return (
    <section className="section-defer border-b border-white/10 bg-gradient-to-b from-[#071527] via-[#040D18] to-[#040D18] py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          label={t.badge}
          title={t.title}
          description={t.description}
        />

        {/* 3 款新增高意图工程 SKU 卡片 */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <FadeContent key={product.slug} delay={i * 0.1}>
              <ProductCard product={product} locale={locale} />
            </FadeContent>
          ))}
        </div>

        {/* 工程选型指南表（盐度 / 控制协议 / 推荐型号） */}
        <FadeContent delay={0.2} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-[#0EA5E9]/20 bg-white/[0.02]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0EA5E9]/5 px-6 py-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-white">
                  {t.selectionTitle}
                </h3>
              </div>
              <Link
                href={localizePath(locale, "/contact")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline"
              >
                <span>{t.cta}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-start text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/45">
                    {t.tableHeaders.map((header) => (
                      <th key={header} className="px-6 py-3.5 text-start font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {t.tableRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-white/[0.02]">
                      <td className="px-6 py-4 font-medium text-white">
                        {row[0]}
                      </td>
                      <td className="px-6 py-4 text-white/65">{row[1]}</td>
                      <td className="px-6 py-4 text-[#38BDF8]" dir="ltr">
                        {row[2]}
                      </td>
                      <td className="px-6 py-4 font-semibold text-white" dir="ltr">
                        {row[3]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
