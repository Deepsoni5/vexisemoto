"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, Phone, ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Header() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/#products", label: "Products" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About Us" },
    { href: "/dealership", label: "Join Dealership" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-zinc-800">
              <Image
                src="/vlogo.png"
                alt="Vexis E Moto"
                fill
                className="object-contain p-1.5"
                sizes="40px"
                priority
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-base font-extrabold tracking-tight text-zinc-900 dark:text-white">
                Vexis E Moto
              </span>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Electric Mobility
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((item) => (
            <Button
              key={item.href}
              asChild
              variant="ghost"
              className="h-10 rounded-xl px-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:hover:text-white"
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 font-semibold text-white shadow-md shadow-blue-200/40 hover:from-blue-700 hover:to-indigo-700 dark:shadow-blue-900/30 sm:inline-flex"
          >
            <a href="tel:+918977115573">
              <Phone className="h-4 w-4" />
              Call
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-xl border-zinc-200 bg-white/70 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:bg-zinc-950 md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              <SheetHeader className="px-2">
                <SheetTitle className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-zinc-800">
                    <Image
                      src="/vlogo.png"
                      alt="Vexis E Moto"
                      fill
                      className="object-contain p-1.5"
                      sizes="40px"
                    />
                  </div>
                  <span className="text-lg font-extrabold tracking-tight">
                    Vexis E Moto
                  </span>
                </SheetTitle>
              </SheetHeader>

              <div className="mt-4 flex flex-col gap-1 px-2">
                {links.map((item) => (
                  <Button
                    key={item.href}
                    asChild
                    variant="ghost"
                    className="h-12 justify-start rounded-2xl px-4 text-base font-semibold"
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
              </div>

              <div className="mt-6 px-2">
                <Button
                  asChild
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-base font-bold text-white shadow-lg shadow-blue-200/40 hover:from-blue-700 hover:to-indigo-700 dark:shadow-blue-900/30"
                >
                  <a href="tel:+918977115573">
                    <Phone className="h-5 w-5" />
                    Call Now
                    <ArrowRight className="ml-auto h-5 w-5" />
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
