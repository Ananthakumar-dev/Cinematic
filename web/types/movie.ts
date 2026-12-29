import {
  Genre,
  Language,
  MovieCertification,
  MovieStatus,
} from "@/enums/movie"

export interface Movie {
  id: number
  slug: string
  title: string
  tagline?: string | null
  overview?: string | null
  releaseDate: string | null
  runtime: number | null
  status: MovieStatus
  genres: Genre[]
  certification: MovieCertification
  originalLanguage: Language
  dubbedLanguages?: Language[]
  promoted: boolean
  posterUrl?: string | null
  trailerUrl?: string | null
  backDropUrl?: string[] | null
  interestCount?: number | null
  createdAt?: string
  updatedAt?: string
}
