import { sanityFetch } from "@/sanity/lib/live";
import {
  ALL_PRODUCTS_QUERY,
  PRODUCTS_BY_CATEGORY_QUERY,
} from "@/lib/sanity/queries/products";
import { ALL_CATEGORIES_QUERY } from "@/lib/sanity/queries/categories";
import { LATEST_BLOGS_QUERY } from "@/lib/sanity/queries/blogs";
import { ProductSection } from "@/components/app/ProductSection";
import { CategoryTiles } from "@/components/app/CategoryTiles";
import { CategoryDropdown } from "@/components/app/CategoryDropdown";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BatteryCharging,
  Leaf,
  ShieldCheck,
  Bike,
  Sparkles,
  Factory,
  Phone,
  MessageSquare,
  BookOpen,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: activeCategory } = await searchParams;

  const [{ data: allProducts }, { data: categories }, { data: categoryProducts }, { data: latestBlogs }] =
    await Promise.all([
      sanityFetch({ query: ALL_PRODUCTS_QUERY }),
      sanityFetch({ query: ALL_CATEGORIES_QUERY }),
      activeCategory
        ? sanityFetch({ query: PRODUCTS_BY_CATEGORY_QUERY, params: { categorySlug: activeCategory } })
        : Promise.resolve({ data: [] }),
      sanityFetch({ query: LATEST_BLOGS_QUERY }),
    ]);

  const products = activeCategory ? categoryProducts : allProducts;

  // Build a count map: categorySlug -> count, and total count
  const totalCount = allProducts.length;
  const countMap: Record<string, number> = {};
  for (const p of allProducts) {
    const slug = p.category?.slug;
    if (slug) countMap[slug] = (countMap[slug] ?? 0) + 1;
  }

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const aboutMessage = encodeURIComponent(
    "Hi! I want to know more about Vexis E Moto.",
  );
  const aboutUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${aboutMessage}`
    : "#products";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Hero */}
      <section className="bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 shadow-xl dark:border-zinc-800">
            <div className="relative aspect-video sm:aspect-16/7 lg:aspect-16/6">
              <Image
                src="/banner.jpeg"
                alt="Vexis E Moto banner"
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                <p className="text-xs font-semibold tracking-widest text-white/70">
                  VEXIS E MOTO
                </p>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Electric Scooters for Everyday India
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                  Clean design, reliable performance, and easy support on
                  WhatsApp.
                </p>
              </div>
            </div>
          </div>
          <div className="pb-10 pt-10 sm:pb-14">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                Low Speed Electric Scooter Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                Our range of low-speed electric scooters is ideal for short and
                daily runs to the market, school drops, and office travel.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 font-semibold text-white hover:from-blue-700 hover:to-indigo-700"
                >
                  <a href="#products">
                    View Models <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section heading */}
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            Shop All Products
          </h2>

          {/* Category selector — mobile: dropdown, desktop: scrollable tiles */}
          {categories.length > 0 && (
            <div className="mb-6">
              {/* Mobile dropdown (client component for onChange) */}
              <CategoryDropdown
                categories={categories}
                activeCategory={activeCategory}
              />

              {/* Desktop scrollable tiles */}
              <div className="hidden sm:block">
                <CategoryTiles
                  categories={categories}
                  activeCategory={activeCategory}
                  countMap={countMap}
                  totalCount={totalCount}
                />
              </div>
            </div>
          )}

          <ProductSection
            products={products}
            activeCategory={activeCategory}
            categoryTitle={
              activeCategory
                ? (categories.find((c) => c.slug === activeCategory)?.title ?? undefined)
                : undefined
            }
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Simple Process
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
              How It Works
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
              From decision to delivery in four easy steps. No paperwork drama.
              No insurance maze. No dealer pressure. Just a WhatsApp chat away
              from owning your Vexis E Moto.
            </p>
          </div>

          {/* Steps */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Step 01 */}
            <div className="relative rounded-3xl border border-zinc-100 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-6xl font-black text-zinc-100 dark:text-zinc-800 select-none">
                01
              </span>
              <div className="mt-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/30">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
                  Pick Your Model
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  8 options. From Race at{" "}
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">
                    &#8377;44,444
                  </span>{" "}
                  to Supreme at{" "}
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">
                    &#8377;75K
                  </span>{" "}
                  — one for every rider.
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div className="relative rounded-3xl border border-zinc-100 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-6xl font-black text-zinc-100 dark:text-zinc-800 select-none">
                02
              </span>
              <div className="mt-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-200/50 dark:shadow-indigo-900/30">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
                  Customize Battery
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Tell us your daily range. We fit the right battery — not more,
                  not less.
                </p>
              </div>
            </div>

            {/* Step 03 — highlighted */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 p-8 shadow-xl shadow-blue-300/30 dark:shadow-blue-900/40">
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10" />
              <span className="text-6xl font-black text-white/20 select-none">
                03
              </span>
              <div className="mt-3 relative">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">
                  &#9733; MOST POPULAR
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-white">
                  Connect on WhatsApp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100">
                  Chat for pricing, dealer info, and your free test ride. No
                  call centre. Real people.
                </p>
              </div>
            </div>

            {/* Step 04 */}
            <div className="relative rounded-3xl border border-zinc-100 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-6xl font-black text-zinc-100 dark:text-zinc-800 select-none">
                04
              </span>
              <div className="mt-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 shadow-lg shadow-emerald-200/50 dark:shadow-emerald-900/30">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
                  Buy + Ride
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Take it home. Ride it for years. Save{" "}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    &#8377;20K+
                  </span>{" "}
                  every year on petrol.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Simple Process
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
              How It Works
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
              From decision to delivery in four easy steps. No paperwork drama.
              No insurance maze. No dealer pressure. Just a WhatsApp chat away
              from owning your Vexis E Moto.
            </p>
          </div>

          {/* Steps */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Step 01 */}
            <div className="relative rounded-3xl border border-zinc-100 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-6xl font-black text-zinc-100 dark:text-zinc-800 select-none">
                01
              </span>
              <div className="mt-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/30">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
                  Pick Your Model
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  8 options. From Race at{" "}
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">
                    &#8377;44,444
                  </span>{" "}
                  to Supreme at{" "}
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">
                    &#8377;75K
                  </span>{" "}
                  — one for every rider.
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div className="relative rounded-3xl border border-zinc-100 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-6xl font-black text-zinc-100 dark:text-zinc-800 select-none">
                02
              </span>
              <div className="mt-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-200/50 dark:shadow-indigo-900/30">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
                  Customize Battery
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Tell us your daily range. We fit the right battery — not more,
                  not less.
                </p>
              </div>
            </div>

            {/* Step 03 — highlighted */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 p-8 shadow-xl shadow-blue-300/30 dark:shadow-blue-900/40">
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10" />
              <span className="text-6xl font-black text-white/20 select-none">
                03
              </span>
              <div className="mt-3 relative">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">
                  &#9733; MOST POPULAR
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-white">
                  Connect on WhatsApp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100">
                  Chat for pricing, dealer info, and your free test ride. No
                  call centre. Real people.
                </p>
              </div>
            </div>

            {/* Step 04 */}
            <div className="relative rounded-3xl border border-zinc-100 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-6xl font-black text-zinc-100 dark:text-zinc-800 select-none">
                04
              </span>
              <div className="mt-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 shadow-lg shadow-emerald-200/50 dark:shadow-emerald-900/30">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
                  Buy + Ride
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Take it home. Ride it for years. Save{" "}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    &#8377;20K+
                  </span>{" "}
                  every year on petrol.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why section */}
      <section className="bg-zinc-50 py-14 dark:bg-zinc-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-widest text-blue-700 dark:text-blue-300">
              WHY VEXIS E MOTO
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
              All the right reasons to choose an Electric Scooter
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {[
              {
                icon: Bike,
                title: "Confident Ride",
                desc: "Stable handling and smooth suspension tuned for daily city roads.",
              },
              {
                icon: BatteryCharging,
                title: "Efficient & Durable",
                desc: "Optimised range and long-lasting components for reliable daily commuting.",
              },
              {
                icon: ShieldCheck,
                title: "Safe & Supported",
                desc: "Inventory-backed models with quick WhatsApp support whenever you need.",
              },
              {
                icon: Leaf,
                title: "Green Initiative",
                desc: "100% electric mobility that reduces emissions and supports a cleaner future.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="h-24 bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/30 dark:to-zinc-950" />
                <div className="-mt-12 px-6 pb-7">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-zinc-900 dark:text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features marquee */}
      <section className="bg-white py-12 dark:bg-zinc-950 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold tracking-widest text-blue-700 dark:text-blue-300">
            20+ SMART FEATURES, FITTED AS STANDARD
          </p>
          <div className="relative mt-8 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50/60 py-6 shadow-lg dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-50 to-transparent dark:from-zinc-900" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-50 to-transparent dark:from-zinc-900" />
            <div className="marquee group flex items-center">
              {(() => {
                const features = [
                  "LED Matrix Headlight",
                  "Digital Meter",
                  "Multiple Ride Modes",
                  "Keyless Start",
                  "App Control",
                  "Navigation Ready",
                  "Bluetooth Speaker",
                  "Anti-theft Alarm",
                  "USB Charging",
                  "Fast Charging Support",
                  "Regenerative Braking",
                  "Side Stand Sensor",
                  "Reverse Mode",
                  "Comfort Seat",
                  "Tubeless Tyres",
                  "Disc Brakes",
                  "IP-rated Components",
                  "Smart Battery BMS",
                  "Warranty Support",
                  "Service Network",
                ];
                const Tag = ({
                  label,
                  prefix,
                }: {
                  label: string;
                  prefix: string;
                }) => (
                  <div
                    key={`${prefix}-${label}`}
                    className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                    <span className="whitespace-nowrap">{label}</span>
                  </div>
                );
                return (
                  <>
                    <div className="marquee-track flex min-w-max items-center gap-3 px-6">
                      {features.map((l) => (
                        <Tag key={l} label={l} prefix="a" />
                      ))}
                    </div>
                    <div
                      aria-hidden="true"
                      className="marquee-track flex min-w-max items-center gap-3 px-6"
                    >
                      {features.map((l) => (
                        <Tag key={l} label={l} prefix="b" />
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
        <style>{`.marquee{-webkit-mask-image:linear-gradient(to right,transparent,black 12%,black 88%,transparent);mask-image:linear-gradient(to right,transparent,black 12%,black 88%,transparent)}.marquee-track{animation:vexis-marquee 32s linear infinite}.marquee:hover .marquee-track{animation-play-state:paused}@keyframes vexis-marquee{0%{transform:translateX(0)}100%{transform:translateX(-100%)}}@media(prefers-reduced-motion:reduce){.marquee-track{animation:none}}`}</style>
      </section>

      {/* FAQ Section */}
      <section className="bg-zinc-50 py-20 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
            {/* Left — sticky header + CTA */}
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                FAQ
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
                Questions,
                <br />
                Answered.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
                Got doubts? We've been asked everything. Here are the ones that
                come up most.
              </p>
              <a
                href="/faq"
                className="mt-8 inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-bold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                View all FAQs
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>

            {/* Right — accordion */}
            <div className="space-y-3">
              {[
                {
                  q: "Do I really not need a licence to ride Vexis?",
                  a: "No licence, no registration, no insurance mandate. Vexis is a non-RTO low-speed EV — legally classified for daily city use. Easy ownership for anyone, including students and seniors.",
                },
                {
                  q: "How much does it cost to charge?",
                  a: "A full charge from home is roughly the cost of a single petrol top-up. Most riders see their electricity bill go up by ₹200–₹400 a month.",
                },
                {
                  q: "How long does the battery last?",
                  a: "Up to 10 years with normal use. Lithium charges in 3–5 hours, lead-acid in 6–8 hours. Battery warranty included with every model.",
                },
                {
                  q: "Can I really save big vs petrol?",
                  a: "Yes. A typical rider saves ₹20,000+ every year vs a petrol scooter.",
                },
                {
                  q: "Can I customise the battery?",
                  a: "Yes. Tell us your daily range — we fit the right battery type (lithium or lead-acid) and capacity. Pay only for what you need.",
                },
              ].map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <summary className="flex cursor-pointer items-center justify-between px-6 py-5 text-base font-semibold text-zinc-900 list-none dark:text-zinc-100">
                    {faq.q}
                    <svg
                      className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <p className="px-6 pb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About + Ready to go electric */}
      <section className="bg-zinc-50 py-14 dark:bg-zinc-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/banner.jpeg"
                alt="Vexis E Moto showroom"
                width={900}
                height={600}
                className="w-full h-auto"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-widest text-blue-700 dark:text-blue-300">
                  INTRODUCING VEXIS E MOTO
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
                  Made in Hyderabad.{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Driven by innovation.
                  </span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Vexis E Moto is focused on dependable, everyday electric
                  mobility built for Indian roads with manufacturing in{" "}
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Hyderabad
                  </span>
                  .
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
                    <Factory className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      Local Manufacturing
                    </p>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                      Faster support and better quality control.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      Quality & Warranty
                    </p>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                      Built to last with inventory-backed models.
                    </p>
                  </div>
                </div>
              </div>
              {/* Ready to go electric CTA card */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 p-8 shadow-xl shadow-blue-300/30 dark:shadow-blue-900/40">
                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
                <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5" />
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
                    Ready to go electric?
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-white">
                    Find your perfect ride today
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100">
                    Talk to us and we will help you pick the right model for
                    your needs and budget.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={aboutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-green-700 shadow-md transition-all hover:bg-zinc-50 hover:shadow-lg"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                    <a
                      href="tel:+918977115573"
                      className="flex items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition-all hover:bg-white/10"
                    >
                      <Phone className="h-4 w-4" />
                      Call Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      {latestBlogs.length > 0 && (
        <section className="bg-white py-14 dark:bg-zinc-950 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  From the Blog
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
                  Latest Posts
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <BookOpen className="h-4 w-4" />
                All Posts
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {latestBlogs.map((blog) => {
                const imageUrl = blog.coverImage?.asset?.url;
                const publishDate = blog.publishedAt
                  ? new Date(blog.publishedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : null;
                return (
                  <Link
                    key={blog._id}
                    href={`/blog/${blog.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    {/* Cover */}
                    <div className="relative h-44 w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={blog.coverImage?.alt ?? blog.title ?? "Blog post"}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600" />
                      )}
                    </div>
                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5">
                      {publishDate && (
                        <div className="mb-2 flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {publishDate}
                        </div>
                      )}
                      <h3 className="line-clamp-2 text-base font-bold leading-snug text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                        {blog.title}
                      </h3>
                      {blog.excerpt && (
                        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                          {blog.excerpt}
                        </p>
                      )}
                      <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                        Read more
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Show More — visible on mobile too */}
            <div className="mt-10 flex justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-300/30 transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl dark:shadow-blue-900/30"
              >
                <BookOpen className="h-4 w-4" />
                See All Posts
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
