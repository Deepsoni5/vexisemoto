"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const HERO_IMAGES = ["/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg"];

export function HeroSlider() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const scrollTo = useCallback(
    (index: number) => {
      api?.scrollTo(index);
    },
    [api],
  );

  return (
    <div className="relative w-full py-6">
      <div className="mx-auto max-w-7xl rounded-3xl overflow-hidden shadow-2xl">
        <Carousel
          setApi={setApi}
          opts={{
            loop: true,
            align: "start",
            dragFree: false,
            containScroll: "trimSnaps",
          }}
          plugins={[
            Autoplay({
              delay: 4000,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
              stopOnLastSnap: false,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-0">
            {HERO_IMAGES.map((image, index) => (
              <CarouselItem key={`hero-slide-${index}`} className="pl-0">
                <HeroSlide image={image} index={index} />
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation arrows */}
          <CarouselPrevious className="left-4 border-white/50 bg-black/40 text-white hover:bg-black/60 hover:text-white sm:left-8 z-10" />
          <CarouselNext className="right-4 border-white/50 bg-black/40 text-white hover:bg-black/60 hover:text-white sm:right-8 z-10" />
        </Carousel>

        {/* Dot indicators */}
        {count > 1 && (
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 z-10">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={`hero-dot-${index}`}
                type="button"
                onClick={() => scrollTo(index)}
                className={cn(
                  "h-3 w-3 rounded-full transition-all duration-300 cursor-pointer",
                  current === index
                    ? "w-8 bg-white"
                    : "bg-white/40 hover:bg-white/60",
                )}
                aria-label={`Go to hero slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface HeroSlideProps {
  image: string;
  index: number;
}

function HeroSlide({ image, index }: HeroSlideProps) {
  return (
    <div className="w-full">
      <Image
        src={image}
        alt={`Vexis E Moto - Slide ${index + 1}`}
        width={1920}
        height={800}
        className="w-full h-auto"
        sizes="100vw"
        priority={index === 0}
      />
    </div>
  );
}
