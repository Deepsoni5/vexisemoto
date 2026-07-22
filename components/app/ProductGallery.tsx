"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { PRODUCT_BY_SLUG_QUERYResult } from "@/sanity.types";

type ProductImages = NonNullable<
  NonNullable<PRODUCT_BY_SLUG_QUERYResult>["images"]
>;

interface ProductGalleryProps {
  images: ProductImages | null;
  productName: string | null;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800">
        <span className="text-zinc-400">No images available</span>
      </div>
    );
  }

  const selectedImage = images[selectedIndex];

  return (
    <div className="flex flex-col gap-3">
      {/* Main Image */}
      <div className="relative overflow-hidden rounded-2xl shadow-lg">
        {selectedImage?.asset?.url ? (
          <>
            <Image
              src={selectedImage.asset.url}
              alt={productName ?? "Product image"}
              width={1200}
              height={800}
              className="w-full h-auto transition-all duration-300"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {images.length > 1 && (
              <div className="absolute bottom-3 right-3 rounded-full bg-black/50 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
                {selectedIndex + 1} / {images.length}
              </div>
            )}
          </>
        ) : (
          <div className="flex h-48 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-800">
            No image
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={image._key}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View image ${index + 1}`}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-zinc-100 transition-all duration-200 dark:bg-zinc-800",
                selectedIndex === index
                  ? "border-blue-500 shadow-md shadow-blue-200/50 dark:shadow-blue-900/30"
                  : "border-transparent opacity-60 hover:opacity-100",
              )}
            >
              {image.asset?.url ? (
                <Image
                  src={image.asset.url}
                  alt={`${productName} thumbnail ${index + 1}`}
                  width={64}
                  height={64}
                  className="h-full w-full object-contain p-1"
                  sizes="64px"
                />
              ) : null}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
