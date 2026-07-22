"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  Zap,
  ShieldCheck,
  Truck,
  Battery,
  Palette,
  Package,
} from "lucide-react";
import { StockBadge } from "@/components/app/StockBadge";
import { formatPrice } from "@/lib/utils";
import type { PRODUCT_BY_SLUG_QUERYResult } from "@/sanity.types";
import ReactMarkdown from "react-markdown";

interface ProductInfoProps {
  product: NonNullable<PRODUCT_BY_SLUG_QUERYResult>;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const message = encodeURIComponent(
    `Hi! I'm interested in ${product.name ?? "this product"}${product.price ? ` (${formatPrice(product.price)})` : ""}`,
  );
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${message}`
    : "#";

  const specs = [
    product.rangeKm && {
      icon: Zap,
      label: "Range",
      value: `${product.rangeKm} KM`,
      color: "text-blue-500",
    },
    product.batteryType && {
      icon: Battery,
      label: "Battery",
      value: product.batteryType,
      color: "text-emerald-500",
    },
    product.color && {
      icon: Palette,
      label: "Color",
      value: product.color,
      color: "text-purple-500",
    },
  ].filter(Boolean) as {
    icon: React.ElementType;
    label: string;
    value: string;
    color: string;
  }[];

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        {product.featured && (
          <Badge className="mb-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white">
            Featured
          </Badge>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
          {product.name}
        </h1>
      </div>

      {/* Price + Stock */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-4xl font-extrabold text-zinc-900 dark:text-white">
            {formatPrice(product.price)}
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Inclusive of all taxes
          </p>
        </div>
        <StockBadge productId={product._id ?? ""} stock={product.stock ?? 0} />
      </div>

      {/* Specs grid */}
      {specs.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {specs.map(({ icon: Icon, label, value, color }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-zinc-100 bg-white p-3 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <Icon className={`h-5 w-5 ${color}`} />
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                {label}
              </span>
              <span className="text-xs font-semibold capitalize text-zinc-900 dark:text-zinc-100">
                {value}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Trust badges */}
      <div className="flex items-center justify-around rounded-xl bg-zinc-50 py-3 dark:bg-zinc-800/50">
        <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <Truck className="h-4 w-4 text-emerald-500" />
          Free Shipping
        </div>
        <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <ShieldCheck className="h-4 w-4 text-blue-500" />1 Year Warranty
        </div>
        <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <Package className="h-4 w-4 text-amber-500" />
          Easy Returns
        </div>
      </div>

      {/* WhatsApp CTA */}
      <Button
        size="lg"
        className="h-14 w-full bg-gradient-to-r from-green-600 to-emerald-600 text-base font-bold text-white shadow-lg shadow-green-200/50 hover:from-green-700 hover:to-emerald-700 hover:shadow-xl hover:shadow-green-300/60 dark:shadow-green-900/30"
        asChild
      >
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <MessageSquare className="mr-2 h-5 w-5" />
          Contact on WhatsApp
        </a>
      </Button>

      {/* Description (Markdown) */}
      {product.description && (
        <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Product Details
          </h2>
          <div className="prose prose-sm prose-zinc max-w-none dark:prose-invert prose-headings:font-bold prose-h1:text-xl prose-h2:text-lg prose-h3:text-base prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-li:text-zinc-600 dark:prose-li:text-zinc-400 prose-strong:text-zinc-900 dark:prose-strong:text-zinc-100">
            <ReactMarkdown>{product.description}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
