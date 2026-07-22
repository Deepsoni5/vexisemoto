import { sanityFetch } from "@/sanity/lib/live";
import {
  ALL_PRODUCTS_QUERY,
} from "@/lib/sanity/queries/products";
import { ProductSection } from "@/components/app/ProductSection";
import { HeroSlider } from "@/components/app/HeroSlider";
import { 
  Zap, Shield, CheckCircle, MessageSquare, 
  Headphones, Truck, Award, ArrowRight,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default async function HomePage() {
  // Fetch all products
  const { data: products } = await sanityFetch({
    query: ALL_PRODUCTS_QUERY,
  });

  // Testimonials data
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Verified Buyer",
      content: "Amazing electric scooter! The range is exactly as advertised and the build quality is top-notch. Highly recommend!",
      rating: 5
    },
    {
      name: "Priya Patel",
      role: "Verified Buyer",
      content: "Best purchase I made this year! Very comfortable ride and customer service is fantastic.",
      rating: 5
    },
    {
      name: "Amit Singh",
      role: "Verified Buyer",
      content: "Great value for money. The scooter looks stylish and performs really well. Battery life is excellent.",
      rating: 4
    }
  ];

  // FAQ data
  const faqs = [
    {
      question: "What is the maximum range per charge?",
      answer: "Our electric scooters offer a range of 80-120 KM per full charge, depending on the model and riding conditions."
    },
    {
      question: "How long does it take to fully charge the battery?",
      answer: "Charging time varies between 4-6 hours for a full charge, depending on the battery capacity."
    },
    {
      question: "What is the warranty period?",
      answer: "All our vehicles come with a standard 1-year warranty on the vehicle and 18 months on the battery."
    },
    {
      question: "Is there a service center nearby?",
      answer: "We have authorized service centers in all major cities. Contact us for more details about service locations near you."
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Page Banner */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Shop All Products
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Premium electric two-wheelers for your lifestyle
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ProductSection products={products} />
      </div>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-white mb-4">
              Why Choose Vexis E Moto?
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Experience the future of urban mobility with our premium electric vehicles
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "High Performance", desc: "Powerful motors with instant acceleration and smooth ride" },
              { icon: Shield, title: "Safety First", desc: "Advanced safety features including anti-theft and GPS tracking" },
              { icon: Award, title: "Premium Quality", desc: "Built with high-grade materials for durability and longevity" },
              { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock customer support for all your queries" }
            ].map((feature, index) => (
              <div key={index} className="text-center p-8 rounded-3xl bg-white dark:bg-zinc-900 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our happy customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 rounded-3xl bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-lg border border-zinc-100 dark:border-zinc-800 hover:-translate-y-2 transition-all duration-300">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-amber-500' : 'text-zinc-300 dark:text-zinc-600'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mr-4">
                    <span className="text-white font-bold">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Find answers to common questions about our products and services
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 shadow-md">
                <AccordionTrigger className="px-8 py-6 text-left text-lg font-semibold text-zinc-900 dark:text-white hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-zinc-600 dark:text-zinc-400">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Go Electric?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers and experience the future of urban commuting today
          </p>
          <Button className="h-14 px-10 bg-white text-blue-700 hover:bg-zinc-100 font-bold text-lg rounded-2xl shadow-xl">
            Shop Now
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
        </div>
      </section>
    </div>
  );
}
