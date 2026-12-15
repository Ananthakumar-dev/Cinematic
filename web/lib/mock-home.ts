export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  meta: string;
  ctaLabel: string;
  secondaryLabel: string;
  image: string;
  href: string;
}

export interface MovieItem {
  id: string;
  title: string;
  genres: string[];
  languages: string[];
  rating?: number;
  votes?: string;
  likes?: string;
  certificate: string;
  format: string;
  poster: string;
  promoted?: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "solaris-premiere",
    eyebrow: "NOW SHOWING IN IMAX 3D",
    title: "Solaris: Beyond the Horizon",
    subtitle:
      "An unforgettable deep-space odyssey crafted for giant screens, thunderous Dolby Atmos sound, and midnight premieres.",
    badge: "Blockbuster Premiere",
    meta: "UA13+ • 2h 38m • Sci-Fi, Adventure",
    ctaLabel: "Book Tickets",
    secondaryLabel: "View Showtimes",
    image: "/images/hero-eclipse.svg",
    href: "#recommended-movies",
  },
  {
    id: "weekend-imax-pass",
    eyebrow: "LIMITED TIME OFFER",
    title: "Flat 25% Off Weekend IMAX & 4DX",
    subtitle:
      "Upgrade your Friday and Saturday nights with laser projection and recliner seating across partner multiplexes.",
    badge: "Weekend Deal",
    meta: "Use code CINEMA25 • Valid Fri – Sun",
    ctaLabel: "Claim Offer",
    secondaryLabel: "Explore Theaters",
    image: "/images/hero-imax.svg",
    href: "#recommended-movies",
  },
  {
    id: "monsoon-festival",
    eyebrow: "CURATED SPOTLIGHT",
    title: "Cinematic Indie & Regional Showcase",
    subtitle:
      "Award-winning stories from across the country returning for exclusive weekend theatrical screenings.",
    badge: "Curated Selection",
    meta: "English, Hindi, Tamil, Malayalam",
    ctaLabel: "Browse Lineup",
    secondaryLabel: "See Schedule",
    image: "/images/hero-monsoon.svg",
    href: "#recommended-movies",
  },
];

export const LANGUAGE_FILTERS = [
  "All",
  "English",
  "Hindi",
  "Tamil",
  "Malayalam",
] as const;

export const RECOMMENDED_MOVIES: MovieItem[] = [
  {
    id: "solaris-beyond",
    title: "Solaris: Beyond the Horizon",
    genres: ["Sci-Fi", "Adventure"],
    languages: ["English", "Hindi"],
    rating: 9.1,
    votes: "148.2K Votes",
    certificate: "UA13+",
    format: "IMAX 3D",
    poster: "/images/movie-1.svg",
    promoted: true,
  },
  {
    id: "red-sands",
    title: "Red Sands",
    genres: ["Action", "Drama"],
    languages: ["English", "Tamil"],
    rating: 8.7,
    votes: "92.4K Votes",
    certificate: "UA16+",
    format: "4DX",
    poster: "/images/movie-2.svg",
  },
  {
    id: "cipher-47",
    title: "Cipher 47",
    genres: ["Thriller", "Mystery"],
    languages: ["English", "Hindi", "Tamil"],
    rating: 8.5,
    votes: "64.1K Votes",
    certificate: "UA",
    format: "2D",
    poster: "/images/movie-3.svg",
  },
  {
    id: "midnight-sonata",
    title: "Midnight Sonata",
    genres: ["Musical", "Romance"],
    languages: ["English"],
    rating: 8.9,
    votes: "51.8K Votes",
    certificate: "U",
    format: "Dolby Atmos",
    poster: "/images/movie-4.svg",
  },
  {
    id: "ironclad",
    title: "Ironclad: The Last Stand",
    genres: ["Action", "Thriller"],
    languages: ["Hindi", "Tamil"],
    rating: 8.4,
    votes: "110.6K Votes",
    certificate: "A",
    format: "IMAX 2D",
    poster: "/images/movie-5.svg",
  },
  {
    id: "monsoon-letters",
    title: "Monsoon Letters",
    genres: ["Drama", "Family"],
    languages: ["Hindi", "Malayalam"],
    likes: "48.9K Likes",
    certificate: "U",
    format: "2D",
    poster: "/images/movie-6.svg",
  },
  {
    id: "cafe-kerala",
    title: "Cafe Kerala",
    genres: ["Comedy", "Drama"],
    languages: ["Malayalam", "Tamil"],
    rating: 9.2,
    votes: "73.5K Votes",
    certificate: "U",
    format: "2D",
    poster: "/images/movie-7.svg",
  },
  {
    id: "starlight-origins",
    title: "Starlight Origins",
    genres: ["Animation", "Fantasy"],
    languages: ["English", "Hindi"],
    rating: 8.8,
    votes: "39.7K Votes",
    certificate: "U",
    format: "3D",
    poster: "/images/movie-8.svg",
  },
];

export const FOOTER_DIRECTORY = [
  {
    heading: "Movies Now Showing",
    links: [
      { label: "Solaris: Beyond the Horizon", href: "#recommended-movies" },
      { label: "Red Sands", href: "#recommended-movies" },
      { label: "Cipher 47", href: "#recommended-movies" },
      { label: "Midnight Sonata", href: "#recommended-movies" },
      { label: "Ironclad: The Last Stand", href: "#recommended-movies" },
      { label: "Cafe Kerala", href: "#recommended-movies" },
    ],
  },
  {
    heading: "Movies by Genre",
    links: [
      { label: "Action Movies", href: "#recommended-movies" },
      { label: "Sci-Fi & Fantasy", href: "#recommended-movies" },
      { label: "Drama Movies", href: "#recommended-movies" },
      { label: "Thriller & Mystery", href: "#recommended-movies" },
      { label: "Comedy Movies", href: "#recommended-movies" },
      { label: "Animation & Family", href: "#recommended-movies" },
    ],
  },
  {
    heading: "Movies by Language",
    links: [
      { label: "Movies in English", href: "#recommended-movies" },
      { label: "Movies in Hindi", href: "#recommended-movies" },
      { label: "Movies in Tamil", href: "#recommended-movies" },
      { label: "Movies in Malayalam", href: "#recommended-movies" },
      { label: "IMAX & 4DX Releases", href: "#recommended-movies" },
    ],
  },
  {
    heading: "Help & Company",
    links: [
      { label: "About Cinematic", href: "#" },
      { label: "Contact Support", href: "#" },
      { label: "FAQs", href: "#" },
      { label: "Terms & Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];
