"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-100 bg-gradient-to-r from-white to-zinc-50/90 dark:border-zinc-800 dark:from-zinc-950 dark:to-zinc-900/90 backdrop-blur-xl shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 h-10 w-10 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-xl font-black text-white">V</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
              Vexis E Moto
            </span>
          </div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="text-sm font-semibold text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
          >
            Contact Us
          </Link>

          <Button
            asChild
            className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200/50 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg dark:shadow-blue-900/30"
          >
            <a href="tel:+918977115573">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">Call Now</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
