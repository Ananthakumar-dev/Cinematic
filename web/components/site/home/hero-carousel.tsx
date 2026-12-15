"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Sparkles, Ticket } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { HERO_SLIDES } from "@/lib/mock-home";

export default function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    api.on("select", handleSelect);
    api.on("reInit", handleSelect);

    return () => {
      api.off("select", handleSelect);
      api.off("reInit", handleSelect);
    };
  }, [api]);

  return (
    <section
      aria-label="Featured premieres and offers"
      className="w-full border-b bg-muted/60 py-4 sm:py-6 dark:bg-muted/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Carousel
          setApi={setApi}
          opts={{ align: "center", loop: true }}
          className="w-full"
        >
          <CarouselContent>
            {HERO_SLIDES.map((slide) => (
              <CarouselItem key={slide.id}>
                <Card className="relative h-64 overflow-hidden rounded-2xl border-0 bg-zinc-950 p-0 text-white shadow-lg ring-1 ring-white/10 sm:h-80 lg:h-90">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    unoptimized
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-zinc-950/95 via-zinc-950/75 to-transparent" />

                  <div className="relative z-10 flex h-full max-w-2xl flex-col justify-center gap-3 p-6 sm:gap-4 sm:p-10 lg:p-12">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-rose-600 text-white hover:bg-rose-600">
                        <Sparkles className="size-3" />
                        {slide.badge}
                      </Badge>
                      <span className="text-xs font-semibold tracking-wider text-rose-300 uppercase">
                        {slide.eyebrow}
                      </span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
                      {slide.title}
                    </h1>

                    <p className="line-clamp-2 max-w-xl text-sm text-zinc-200 sm:text-base">
                      {slide.subtitle}
                    </p>

                    <p className="text-xs font-medium text-zinc-300 sm:text-sm">
                      {slide.meta}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={slide.href}
                        className={cn(
                          buttonVariants({ size: "lg" }),
                          "bg-rose-600 text-white hover:bg-rose-700"
                        )}
                      >
                        <Ticket className="size-4" />
                        {slide.ctaLabel}
                      </Link>
                      <Link
                        href={slide.href}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "lg" }),
                          "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                        )}
                      >
                        <Play className="size-4" />
                        {slide.secondaryLabel}
                      </Link>
                    </div>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="left-3 hidden size-9 border-white/20 bg-zinc-950/70 text-white backdrop-blur-sm hover:bg-zinc-900 hover:text-white sm:inline-flex" />
          <CarouselNext className="right-3 hidden size-9 border-white/20 bg-zinc-950/70 text-white backdrop-blur-sm hover:bg-zinc-900 hover:text-white sm:inline-flex" />
        </Carousel>

        {/* Slide Indicators */}
        <div
          className="mt-3 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Carousel slides"
        >
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={selectedIndex === index}
              aria-label={`Go to ${slide.title}`}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                "h-2 rounded-full transition-all",
                selectedIndex === index
                  ? "w-6 bg-rose-600"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
