"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import {
  useTotalPrice,
  useTotalItems,
  useCartItems,
  useCartActions,
} from "@/lib/store/cart-store-provider";

// TODO: Replace with your actual WhatsApp number (in international format, e.g., "447123456789")
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

interface CartSummaryProps {
  hasStockIssues?: boolean;
}

export function CartSummary({ hasStockIssues = false }: CartSummaryProps) {
  const totalPrice = useTotalPrice();
  const totalItems = useTotalItems();
  const cartItems = useCartItems();
  const { closeCart } = useCartActions();

  if (totalItems === 0) return null;

  // Generate WhatsApp message
  const generateWhatsAppMessage = () => {
    let message = "Hello! I'm interested in the following items:\n\n";
    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - ${formatPrice(item.price)} x ${item.quantity}\n`;
    });
    message += `\nTotal: ${formatPrice(totalPrice)}`;
    return encodeURIComponent(message);
  };

  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${generateWhatsAppMessage()}`
    : "#";

  return (
    <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
      <div className="flex justify-between text-base font-medium text-zinc-900 dark:text-zinc-100">
        <span>Subtotal</span>
        <span>{formatPrice(totalPrice)}</span>
      </div>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Contact us on WhatsApp to place your order
      </p>
      <div className="mt-4">
        {hasStockIssues ? (
          <Button disabled className="w-full">
            Resolve stock issues to continue
          </Button>
        ) : (
          <Button
            asChild
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => closeCart()}
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Contact on WhatsApp
            </a>
          </Button>
        )}
      </div>
      <div className="mt-3 text-center">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          Continue Shopping →
        </Link>
      </div>
    </div>
  );
}
