import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageSquare } from "lucide-react";

const faqs = [
  {
    q: "Do I really not need a licence to ride Vexis?",
    a: "No licence, no registration, no insurance mandate. Vexis is a non-RTO low-speed EV — legally classified for daily city use. Easy ownership for anyone, including students and seniors.",
  },
  {
    q: "How much does it cost to charge?",
    a: "A full charge from home is roughly the cost of a single petrol top-up — a fraction of what you'd pay for a tank. Most riders see their electricity bill go up by ₹200–₹400 a month.",
  },
  {
    q: "How long does the battery last?",
    a: "Up to 10 years with normal use. Lithium charges in 3–5 hours, lead-acid in 6–8 hours. Battery warranty included with every model.",
  },
  {
    q: "What if my scooter has an issue?",
    a: "Call or WhatsApp us and you'll get assured service. Our dealer network across 15 states means help is never far away.",
  },
  {
    q: "Can I really save big vs petrol?",
    a: "Yes. A typical rider saves ₹20,000+ every year vs a petrol scooter.",
  },
  {
    q: "Where can I see and test ride one?",
    a: "Connect with us on WhatsApp — we'll guide you to your nearest dealer for a free test ride. No pressure, no commitment.",
  },
  {
    q: "What about safety and build quality?",
    a: "Vexis is ISO certified. High-quality fibre body, hydraulic shockers, anti-theft alarm, strong BLDC motor — built for Indian roads.",
  },
  {
    q: "Can I customise the battery?",
    a: "Yes. Tell us your daily range — we fit the right battery type (lithium or lead-acid) and capacity. Pay only for what you need.",
  },
];

export default function FAQPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I have a question about Vexis E Moto.")}`
    : "#";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-4">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
            FAQ
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Questions, Answered
          </h1>
          <p className="mt-4 text-lg text-blue-100">
            Got doubts? We've been asked everything.
          </p>
        </div>
      </div>

      {/* FAQ list */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-2xl border border-zinc-200 bg-white px-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-zinc-900 hover:no-underline dark:text-zinc-100">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA */}
          <div className="mt-12 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-center shadow-xl shadow-blue-300/30">
            <h2 className="text-xl font-extrabold text-white">
              Still have questions?
            </h2>
            <p className="mt-2 text-sm text-blue-100">
              Chat with us directly — real people, no bots.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-green-700 shadow-md transition-all hover:bg-zinc-50 hover:shadow-lg"
            >
              <MessageSquare className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
