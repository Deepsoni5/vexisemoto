import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageSquare,
  Zap,
  ShieldCheck,
  Users,
  Award,
} from "lucide-react";

export default function AboutPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I want to know more about Vexis E Moto.")}`
    : "#";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 py-24 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white" />
          <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-white" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
            Our Story
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Built in Hyderabad.
            <br />
            Made for India.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
            Vexis E Moto is a Hyderabad-based electric vehicle company focused
            on making reliable, affordable, and stylish electric two-wheelers
            for everyday Indian roads.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                Our Mission
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
                Driving the future of electric mobility
              </h2>
              <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                We believe every Indian deserves access to clean, affordable,
                and dependable transportation. Vexis E Moto was founded with one
                goal: to build electric scooters that work for real Indian
                roads, real Indian families, and real Indian budgets.
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                From our manufacturing facility in Hyderabad, we design, build,
                and deliver electric vehicles with a strong focus on quality,
                performance, and after-sales support.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-bold text-white shadow-md transition-all hover:bg-green-700 hover:shadow-lg"
                >
                  <MessageSquare className="h-5 w-5" />
                  Chat with Us
                </a>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3 font-bold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <Phone className="h-5 w-5" />
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/banner.jpeg"
                alt="Vexis E Moto facility"
                width={800}
                height={600}
                className="w-full h-auto"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              What We Stand For
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              Our Core Values
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Zap,
                title: "Performance",
                desc: "Every scooter is engineered to deliver consistent power and range for Indian road conditions.",
                color: "bg-blue-50 dark:bg-blue-900/20",
                iconColor: "text-blue-600",
              },
              {
                icon: ShieldCheck,
                title: "Reliability",
                desc: "Quality components and rigorous testing ensure your scooter runs day after day.",
                color: "bg-emerald-50 dark:bg-emerald-900/20",
                iconColor: "text-emerald-600",
              },
              {
                icon: Users,
                title: "Community",
                desc: "We support our customers and dealers with responsive WhatsApp-first service.",
                color: "bg-purple-50 dark:bg-purple-900/20",
                iconColor: "text-purple-600",
              },
              {
                icon: Award,
                title: "Innovation",
                desc: "Continuously improving our designs with smart features at affordable prices.",
                color: "bg-amber-50 dark:bg-amber-900/20",
                iconColor: "text-amber-600",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-zinc-100 bg-zinc-50 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className={`inline-flex rounded-xl p-3 ${v.color}`}>
                  <v.icon className={`h-6 w-6 ${v.iconColor}`} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-3 text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Find Us
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
              Visit Our Showroom
            </h2>
            <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-5 w-5 text-rose-500" />
              <p>
                Plot No.16, Ammasani Venkat Reddy Colony, Boduppal, Hyderabad
                500092
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-zinc-200 dark:ring-zinc-800">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.685604967324!2d78.58342417462786!3d17.426869251667608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9ea3ccd467b3%3A0xe440e2a88ca4635b!2sAmmasani%20venkatreddy%20colony%2C%20Hyderabad%2C%20Telangana%20500092!5e0!3m2!1sen!2sin!4v1784735548451!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Vexis E Moto Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
