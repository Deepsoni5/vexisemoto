"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, Zap, ShieldCheck, Truck } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { StockBadge } from "@/components/app/StockBadge";
import type { ALL_PRODUCTS_QUERYResult } from "@/sanity.types";

type Product = ALL_PRODUCTS_QUERYResult[number];

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [hoveredImageIndex, setHoveredImageIndex] = useState<number | null>(
    null,
  );

  const images = product.images ?? [];
  const mainImageUrl = images[0]?.asset?.url;
  const displayedImageUrl =
    hoveredImageIndex !== null
      ? images[hoveredImageIndex]?.asset?.url
      : mainImageUrl;

  const stock = product.stock ?? 0;
  const isOutOfStock = stock <= 0;
  const hasMultipleImages = images.length > 1;

  // Get WhatsApp number from env
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  // Create WhatsApp message text
  const message = encodeURIComponent(
    `Hi! I'm interested in ${product.name ?? "this product"}${product.price ? ` (${formatPrice(product.price)})` : ""}`,
  );
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${message}`
    : "#";

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden rounded-xl border-0 bg-white p-0 shadow-md shadow-zinc-200/50 ring-1 ring-zinc-100 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-300/60 dark:bg-zinc-900 dark:ring-zinc-800 dark:shadow-zinc-950/50 dark:hover:shadow-zinc-900/80 w-full max-w-[320px] mx-auto">
      {/* Premium badge */}
      <div className="absolute left-3 top-3 z-10">
        {product.featured && (
          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md text-[10px] px-2 py-0.5">
            Featured
          </Badge>
        )}
      </div>

      {/* Out of stock badge */}
      {isOutOfStock && (
        <div className="absolute right-3 top-3 z-10">
          <Badge
            variant="destructive"
            className="rounded-full px-3 py-0.5 text-[10px] font-semibold shadow-md"
          >
            Out of Stock
          </Badge>
        </div>
      )}

      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative h-48 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          {displayedImageUrl ? (
            <Image
              src={displayedImageUrl}
              alt={product.name ?? "Product image"}
              fill
              className="object-cover transition-all duration-500 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-zinc-400">
              <svg
                className="h-20 w-20 opacity-30"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
          {/* Gradient overlay for hover effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </Link>

      {/* Thumbnail strip - only show if multiple images */}
      {hasMultipleImages && (
        <div className="flex gap-1.5 border-t border-zinc-100 bg-gradient-to-b from-zinc-50 to-white p-2.5 dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-900">
          {images.slice(0, 4).map((image, index) => (
            <button
              key={image._key ?? index}
              type="button"
              className={cn(
                "relative h-12 flex-1 overflow-hidden rounded-lg transition-all duration-300 border",
                hoveredImageIndex === index
                  ? "ring-1.5 ring-blue-500 border-blue-500 shadow-sm dark:ring-blue-400 dark:border-blue-400"
                  : "border-zinc-200 opacity-70 hover:opacity-100 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600",
              )}
              onMouseEnter={() => setHoveredImageIndex(index)}
              onMouseLeave={() => setHoveredImageIndex(null)}
            >
              {image.asset?.url && (
                <Image
                  src={image.asset.url}
                  alt={`${product.name} - view ${index + 1}`}
                  fill
                  className="object-contain p-0.5"
                  sizes="60px"
                />
              )}
            </button>
          ))}
        </div>
      )}

      <CardContent className="flex flex-col gap-1.5 p-4 pb-2">
        <div className="space-y-1.5">
          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="line-clamp-2 text-base font-bold leading-snug text-zinc-900 transition-colors group-hover:text-blue-700 dark:text-zinc-100 dark:group-hover:text-blue-400">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center justify-between gap-2">
            <p className="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              {formatPrice(product.price)}
            </p>
            <StockBadge productId={product._id ?? ""} stock={stock} />
          </div>

          {/* Quick specs preview */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {product.rangeKm && (
              <Badge
                variant="secondary"
                className="bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 text-[10px] px-2 py-0.5"
              >
                {product.rangeKm} KM
              </Badge>
            )}
            {product.batteryType && (
              <Badge
                variant="secondary"
                className="bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 text-[10px] px-2 py-0.5"
              >
                {product.batteryType}
              </Badge>
            )}
            {product.color && (
              <Badge
                variant="secondary"
                className="bg-purple-50 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 text-[10px] px-2 py-0.5"
              >
                {product.color}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex flex-col gap-2">
        {/* Features strip */}
        <div className="flex justify-around py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800">
          <div className="flex items-center gap-1 text-[10px] text-zinc-600 dark:text-zinc-400">
            <Truck className="h-3 w-3 text-emerald-500" />
            <span>Shipping</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-zinc-600 dark:text-zinc-400">
            <ShieldCheck className="h-3 w-3 text-blue-500" />
            <span>Warranty</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-zinc-600 dark:text-zinc-400">
            <Zap className="h-3 w-3 text-amber-500" />
            <span>Delivery</span>
          </div>
        </div>

        {/* WhatsApp Button */}
        <Button
          className="w-full h-10 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold shadow-md shadow-green-200/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-300/60 dark:shadow-green-900/40 dark:hover:shadow-green-800/50 text-sm"
          asChild
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageSquare className="mr-1.5 h-4 w-4" />
            Contact on WhatsApp
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
