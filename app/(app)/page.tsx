import { sanityFetch } from "@/sanity/lib/live";
import { ALL_PRODUCTS_QUERY } from "@/lib/sanity/queries/products";
import { ProductSection } from "@/components/app/ProductSection";
import Image from "next/image";
import {
  ArrowRight,
  BatteryCharging,
  Leaf,
  ShieldCheck,
  Bike,
  Sparkles,
  Factory,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  // Fetch all products
  const { data: products } = await sanityFetch({
    query: ALL_PRODUCTS_QUERY,
  });
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const aboutMessage = encodeURIComponent(
    "Hi! I want to know more about Vexis E Moto (manufacturing, service and models).",
  );
  const aboutUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${aboutMessage}`
    : "#products";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <section className="bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-900 shadow-xl shadow-zinc-950/10 ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-zinc-950/40 dark:ring-white/10">
            <div className="relative aspect-[16/9] sm:aspect-[16/7] lg:aspect-[16/6]">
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
            <div className="grid gap-8 rounded-3xl border border-zinc-200 bg-white p-6 shadow-lg shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-zinc-950/30 sm:p-10">
              <div className="space-y-3">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                  Low Speed Electric Scooter Overview
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                  Our range of low-speed electric scooters is ideal for short
                  and daily runs to the market, school drops, and office travel.
                  Vexis E Moto gives you an electric scooter range that gives
                  you the confidence to travel your regular distances every day.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 font-semibold text-white shadow-lg shadow-blue-200/40 hover:from-blue-700 hover:to-indigo-700 dark:shadow-blue-900/30"
                >
                  <a href="#products">
                    View Models
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Tap any product to view details, then contact us on WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
              Shop All Products
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Browse models, check stock, and message us instantly on WhatsApp.
            </p>
          </div>
          <ProductSection products={products} />
        </div>
      </section>

      <section className="bg-zinc-50 py-14 dark:bg-zinc-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-blue-600 to-indigo-600" />
              <p className="text-xs font-semibold tracking-widest text-blue-700 dark:text-blue-300">
                WHY VEXIS E MOTO
              </p>
            </div>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
              All the right reasons to choose an Electric Scooter
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
              Comfort, efficiency, everyday practicality and a cleaner planet —
              engineered into every Vexis E Moto ride.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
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
                className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-lg shadow-zinc-950/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-zinc-950/40"
              >
                <div className="h-28 bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/30 dark:to-zinc-950" />
                <div className="-mt-12 px-6 pb-7">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg shadow-blue-200/40 ring-1 ring-white/10 dark:shadow-blue-900/30">
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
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

      <section className="bg-white py-12 dark:bg-zinc-950 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-blue-600 to-indigo-600" />
            <p className="text-xs font-semibold tracking-widest text-blue-700 dark:text-blue-300">
              20+ SMART FEATURES, FITTED AS STANDARD
            </p>
            <span className="h-px w-10 bg-gradient-to-r from-indigo-600 to-blue-600" />
          </div>

          <div className="relative mt-8 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50/60 py-6 shadow-lg shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-zinc-950/40">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-50 via-zinc-50/80 to-transparent dark:from-zinc-900 dark:via-zinc-900/80" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-50 via-zinc-50/80 to-transparent dark:from-zinc-900 dark:via-zinc-900/80" />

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

                return (
                  <>
                    <div className="marquee-track flex min-w-max items-center gap-3 px-6">
                      {features.map((label) => (
                        <div
                          key={`a-${label}`}
                          className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200/40 dark:shadow-blue-900/30">
                            <Sparkles className="h-3.5 w-3.5" />
                          </span>
                          <span className="whitespace-nowrap">{label}</span>
                        </div>
                      ))}
                    </div>
                    <div
                      aria-hidden="true"
                      className="marquee-track flex min-w-max items-center gap-3 px-6"
                    >
                      {features.map((label) => (
                        <div
                          key={`b-${label}`}
                          className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200/40 dark:shadow-blue-900/30">
                            <Sparkles className="h-3.5 w-3.5" />
                          </span>
                          <span className="whitespace-nowrap">{label}</span>
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>

        <style>{`
          .marquee {
            -webkit-mask-image: linear-gradient(
              to right,
              transparent,
              black 12%,
              black 88%,
              transparent
            );
            mask-image: linear-gradient(
              to right,
              transparent,
              black 12%,
              black 88%,
              transparent
            );
          }
          .marquee-track {
            animation: vexis-marquee 32s linear infinite;
          }
          .marquee:hover .marquee-track {
            animation-play-state: paused;
          }
          @keyframes vexis-marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-100%);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .marquee-track {
              animation: none;
            }
          }
        `}</style>
      </section>

      <section className="bg-zinc-50 py-14 dark:bg-zinc-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl shadow-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-zinc-950/40">
                <div className="relative aspect-[16/11]">
                  <Image
                    src="/banner.jpeg"
                    alt="Vexis E Moto manufacturing and showroom"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className="absolute -bottom-6 -right-2 w-[62%] sm:-bottom-8 sm:right-0 sm:w-[52%]">
                <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-950/15 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-zinc-950/50">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/2.jpg"
                      alt="Vexis E Moto team"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 60vw, 26vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/55 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
                      <MapPin className="h-4 w-4" />
                      Hyderabad, India
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-gradient-to-r from-blue-600 to-indigo-600" />
                <p className="text-xs font-semibold tracking-widest text-blue-700 dark:text-blue-300">
                  INTRODUCING VEXIS E MOTO
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
                  Made in Hyderabad.
                  <br />
                  Driven by innovation.
                </h2>
                <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
                  Vexis E Moto is focused on dependable, everyday electric
                  mobility built for Indian roads. Our vehicles combine
                  performance, smart features and value — with manufacturing in{" "}
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Hyderabad
                  </span>
                  .
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-zinc-950/30">
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200/40 dark:shadow-blue-900/30">
                      <Factory className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                        Local Manufacturing
                      </p>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                        Faster support and better control on quality.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-zinc-950/30">
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200/40 dark:shadow-blue-900/30">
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
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 font-semibold text-white shadow-lg shadow-blue-200/40 hover:from-blue-700 hover:to-indigo-700 dark:shadow-blue-900/30"
                >
                  <a href={aboutUrl} target="_blank" rel="noopener noreferrer">
                    More about us
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Want dealer/service info? Message us and we’ll guide you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
