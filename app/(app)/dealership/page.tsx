import {
  MessageSquare,
  Phone,
  MapPin,
  TrendingUp,
  Users,
  Wrench,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

export default function DealershipPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'm interested in joining the Vexis E Moto dealership network.")}`
    : "#";

  const benefits = [
    {
      icon: TrendingUp,
      title: "Growing Market",
      desc: "India's EV sector is booming. Be part of a fast-growing industry with strong government backing and rising consumer demand.",
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      icon: BadgeCheck,
      title: "Trusted Brand",
      desc: "Partner with a Hyderabad-based manufacturer known for quality, reliability, and responsive customer support.",
      color: "text-emerald-600",
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
    },
    {
      icon: Wrench,
      title: "Full Support",
      desc: "We provide product training, marketing materials, and dedicated support to help your dealership succeed.",
      color: "text-purple-600",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      icon: Users,
      title: "Community Network",
      desc: "Join a network of like-minded entrepreneurs and dealers across Telangana and beyond.",
      color: "text-amber-600",
      bg: "bg-amber-50 dark:bg-amber-900/20",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Reach Out",
      desc: "Message us on WhatsApp or call us to express your interest in becoming a Vexis E Moto dealer.",
    },
    {
      step: "02",
      title: "Discussion",
      desc: "We discuss your location, investment capacity, and business goals in a one-on-one call.",
    },
    {
      step: "03",
      title: "Agreement",
      desc: "We finalize the dealership agreement with clear terms, pricing, and support commitments.",
    },
    {
      step: "04",
      title: "Launch",
      desc: "Set up your showroom, receive your first stock, and start selling with our full backing.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-blue-600 to-blue-700 py-24 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white" />
          <div className="absolute -bottom-20 right-40 h-64 w-64 rounded-full bg-white" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
            Dealership Program
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Grow with Vexis E Moto
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
            Join our expanding dealer network and build a profitable business in
            the fastest-growing segment of the Indian automobile industry.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-green-700 shadow-xl transition-all hover:bg-zinc-50 hover:shadow-2xl"
            >
              <MessageSquare className="h-5 w-5" />
              Apply on WhatsApp
            </a>
            <a
              href="tel:+918977115573"
              className="flex items-center gap-2 rounded-2xl border-2 border-white/40 px-8 py-4 text-base font-bold text-white transition-all hover:bg-white/10"
            >
              <Phone className="h-5 w-5" />
              Call Us
            </a>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Why Partner With Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              Dealer Benefits
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className={`inline-flex rounded-xl p-3 ${b.bg}`}>
                  <b.icon className={`h-6 w-6 ${b.color}`} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Simple Process
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              How to Join
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {steps.map((s) => (
              <div
                key={s.step}
                className="flex gap-5 rounded-2xl border border-zinc-100 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span className="shrink-0 text-4xl font-black text-blue-100 dark:text-blue-900">
                  {s.step}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 p-10 text-center shadow-2xl shadow-blue-300/30 dark:shadow-blue-900/40">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
            <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-white/5" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Ready to become a dealer?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-blue-100">
                Reach out today and let us walk you through the opportunity. No
                complicated forms — just a quick WhatsApp message.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-green-700 shadow-lg transition-all hover:bg-zinc-50 hover:shadow-xl"
                >
                  <MessageSquare className="h-5 w-5" />
                  Apply on WhatsApp
                  <ArrowRight className="h-5 w-5" />
                </a>
                <div className="flex items-center gap-2 text-sm text-blue-200">
                  <MapPin className="h-4 w-4" />
                  Hyderabad, Telangana
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
