import HeroCarousel from "@/components/site/home/hero-carousel";
import RecommendedMovies from "@/components/site/home/recommended-movies";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroCarousel />
      <RecommendedMovies />
    </div>
  );
}
