"use client";

import Image from "next/image";
import { Droplets } from "lucide-react";
import { useState } from "react";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders a product image with a graceful fallback to the branded
 * "Product Image" placeholder when the asset is missing or fails to load.
 *
 * NOTE: this component only DISPLAYS the image path that the product data
 * already declares (`product.images[i]`). It never fetches, proxies, or
 * hot-links external imagery. Assets must be committed to the repo via the
 * unified authority workflow (licensed images only) before they render.
 */
export function ProductImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0A1628] to-[#0F1F3A] ${className}`}
      >
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#0EA5E9]/10">
            <Droplets className="h-10 w-10 text-[#0EA5E9]" />
          </div>
          <p className="text-sm text-white/30">
            {alt}
            <br />
            <span className="text-xs">Product Image</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
