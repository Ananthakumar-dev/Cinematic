"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star, ThumbsUp } from "lucide-react";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  LANGUAGE_FILTERS,
  RECOMMENDED_MOVIES,
  type MovieItem,
} from "@/lib/mock-home";

function MovieCard({ movie }: { movie: MovieItem }) {
  return (
    <Card className="group gap-0 rounded-none border-0 bg-transparent p-0 shadow-none ring-0">
      <div className="relative overflow-hidden rounded-xl bg-zinc-900 shadow-sm ring-1 ring-border/70">
        <AspectRatio ratio={2 / 3}>
          <Image
            src={movie.poster}
            alt={movie.title}
            fill
            unoptimized
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </AspectRatio>

        {/* Top badges */}
        <div className="absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between gap-2">
          {movie.promoted ? (
            <Badge className="bg-rose-600 text-[10px] tracking-wide text-white uppercase hover:bg-rose-600">
              Promoted
            </Badge>
          ) : (
            <span />
          )}

          <Badge
            variant="secondary"
            className="bg-zinc-950/80 text-[11px] font-medium text-white backdrop-blur-xs"
          >
            {movie.format}
          </Badge>
        </div>

        {/* BookMyShow-style bottom rating bar */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-zinc-950/90 px-3 py-2 text-xs text-white backdrop-blur-xs">
          {movie.rating ? (
            <div className="flex items-center gap-1.5 font-semibold">
              <Star className="size-3.5 fill-rose-500 text-rose-500" />
              <span>{movie.rating.toFixed(1)}/10</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 font-semibold">
              <ThumbsUp className="size-3.5 fill-emerald-400 text-emerald-400" />
              <span>Interested</span>
            </div>
          )}

          <span className="text-[11px] text-zinc-300">
            {movie.votes ?? movie.likes}
          </span>
        </div>
      </div>

      {/* Movie title & genres */}
      <div className="space-y-1 pt-3">
        <h3 className="line-clamp-1 text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-rose-600 dark:group-hover:text-rose-400">
          {movie.title}
        </h3>
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {movie.genres.join("/")}
        </p>
        <p className="line-clamp-1 text-xs text-muted-foreground/80">
          {movie.certificate} • {movie.languages.join(", ")}
        </p>
      </div>
    </Card>
  );
}

export default function RecommendedMovies() {
  const [selectedLanguage, setSelectedLanguage] = React.useState<string>("All");

  const filteredMovies = React.useMemo(() => {
    if (selectedLanguage === "All") {
      return RECOMMENDED_MOVIES;
    }
    return RECOMMENDED_MOVIES.filter((movie) =>
      movie.languages.includes(selectedLanguage)
    );
  }, [selectedLanguage]);

  return (
    <section
      id="recommended-movies"
      aria-labelledby="recommended-movies-heading"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2
            id="recommended-movies-heading"
            className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
          >
            Recommended Movies
          </h2>
          <p className="text-sm text-muted-foreground">
            Top-rated blockbusters and weekend picks playing near you
          </p>
        </div>

        <Link
          href="#recommended-movies"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "w-fit gap-1 px-2 text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
          )}
        >
          <span>See All</span>
          <ChevronRight className="size-4" />
        </Link>
      </div>

      {/* Language Filter Tabs */}
      <Tabs
        value={selectedLanguage}
        onValueChange={(value) => setSelectedLanguage(String(value))}
        className="mb-6"
      >
        <TabsList className="h-auto flex-wrap justify-start gap-1 bg-muted/80 p-1">
          {LANGUAGE_FILTERS.map((language) => (
            <TabsTrigger
              key={language}
              value={language}
              className="px-3 py-1 text-xs sm:text-sm"
            >
              {language}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Movies Carousel */}
      <Carousel
        key={selectedLanguage}
        opts={{ align: "start", slidesToScroll: 1 }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {filteredMovies.map((movie) => (
            <CarouselItem
              key={movie.id}
              className="basis-1/2 pl-4 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
            >
              <MovieCard movie={movie} />
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-2 top-[38%] -translate-y-1/2 size-9 border-border/80 bg-background/95 shadow-md backdrop-blur-xs hover:bg-background md:-left-4" />
        <CarouselNext className="right-2 top-[38%] -translate-y-1/2 size-9 border-border/80 bg-background/95 shadow-md backdrop-blur-xs hover:bg-background md:-right-4" />
      </Carousel>
    </section>
  );
}
