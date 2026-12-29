import type { Product } from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { Shield, Zap, Wrench } from "lucide-react";

interface TechSpecsTableProps {
  product: Product;
  locale?: Locale;
}

export function TechSpecsTable({ product, locale = "en" }: TechSpecsTableProps) {
  const { specGroups, specLabels } = getMessages(locale).productsUi;

  const groups = [
    {
      title: specGroups.electrical,
      icon: Zap,
      specs: [
        { label: specLabels.voltage, value: product.specs.voltage, critical: true },
        { label: specLabels.wattage, value: `${product.specs.wattage}W`, critical: false },
        { label: specLabels.lumenOutput, value: `${product.specs.lumenOutput} lm`, critical: false },
        { label: specLabels.beamAngle, value: `${product.specs.beamAngle}°`, critical: false },
        { label: specLabels.controlProtocol, value: product.specs.controlProtocol, critical: true },
        { label: specLabels.colorTemp, value: product.specs.colorTemp, critical: false },
      ],
    },
    {
      title: specGroups.physical,
      icon: Shield,
      specs: [
        { label: specLabels.material, value: `${product.specs.material} (EN 1.4404)`, critical: true },
        { label: specLabels.ipRating, value: product.specs.ipRating, critical: true },
        ...(product.specs.salinityRating
          ? [{ label: specLabels.salinityRating, value: product.specs.salinityRating, critical: true }]
          : []),
        { label: specLabels.certifications, value: product.specs.certifications.join(", "), critical: true },
        { label: specLabels.warranty, value: product.specs.warranty, critical: false },
        { label: specLabels.lifespan, value: product.specs.lifespan, critical: false },
      ],
    },
    {
      title: specGroups.dimensions,
      icon: Wrench,
      specs: [
        { label: specLabels.diameter, value: `Ø${product.specs.dimensions.diameter} mm`, critical: false },
        { label: specLabels.height, value: `${product.specs.dimensions.height} mm`, critical: false },
        ...(product.specs.dimensions.cutout
          ? [{ label: specLabels.cutout, value: `Ø${product.specs.dimensions.cutout} mm`, critical: false }]
          : []),
        ...(product.specs.dimensions.centerHole
          ? [{ label: specLabels.centerHole, value: `Ø${product.specs.dimensions.centerHole} mm`, critical: true }]
          : []),
        { label: specLabels.cableLength, value: `${product.specs.cableLength} m`, critical: false },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <div
          key={group.title}
          className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
            <group.icon className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
            <h4 className="text-sm font-semibold text-white">{group.title}</h4>
          </div>
          <div className="divide-y divide-white/5">
            {group.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-wrap items-center justify-between gap-2 px-5 py-3"
              >
                <span className="text-sm text-white/55">{spec.label}</span>
                <span
                  dir="ltr"
                  className={`text-sm font-medium ${
                    spec.critical ? "text-[#38BDF8]" : "text-white"
                  }`}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
