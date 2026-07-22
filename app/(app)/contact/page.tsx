import { MapPin, Phone, MessageSquare, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to know more about your electric vehicles.")}`
    : "#";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Contact Us
        </h1>
        <p className="mt-3 text-blue-100 text-lg">
          We're here to help. Reach out anytime.
        </p>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-800">
              <h2 className="mb-5 text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Get in Touch
              </h2>

              <div className="flex flex-col gap-4">
                <a
                  href="tel:+918977115573"
                  className="flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/30">
                    <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Phone
                    </p>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                      +91 8977115573
                    </p>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                      +91 9403890097
                    </p>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 dark:bg-green-900/30">
                    <MessageSquare className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      WhatsApp
                    </p>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                      Chat with us
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-xl p-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 dark:bg-rose-900/30">
                    <MapPin className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Address
                    </p>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                      Plot No.16, Ammasani Venkat Reddy Colony,
                      <br />
                      Venkat Reddy Nagar, Boduppal,
                      <br />
                      Hyderabad, Telangana 500092
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl p-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-900/30">
                    <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Business Hours
                    </p>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                      Mon – Sat: 9 AM – 7 PM
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <Button
              size="lg"
              className="h-14 w-full bg-gradient-to-r from-green-600 to-emerald-600 text-base font-bold text-white shadow-lg shadow-green-200/50 hover:from-green-700 hover:to-emerald-700 dark:shadow-green-900/30"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageSquare className="mr-2 h-5 w-5" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-zinc-100 dark:ring-zinc-800">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.685604967324!2d78.58342417462786!3d17.426869251667608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9ea3ccd467b3%3A0xe440e2a88ca4635b!2sAmmasani%20venkatreddy%20colony%2C%20Hyderabad%2C%20Telangana%20500092!5e0!3m2!1sen!2sin!4v1784735548451!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "450px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Vexis E Moto Location"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
