import * as z from "zod";
import {
  Genre,
  Language,
  MovieCertification,
  MovieStatus,
} from "@/enums/movie";
import { ACCEPTED_MOVIE_IMAGE_TYPES, MAX_FILE_SIZE } from "@/lib/common";

const optionalImageFileSchema = z
  .custom<File>((val) => val instanceof File, {
    message: "Invalid image file",
  })
  .refine((file) => file.size <= MAX_FILE_SIZE, {
    message: `File must be at most ${MAX_FILE_SIZE / 1024 / 1024}MB`,
  })
  .refine((file) => ACCEPTED_MOVIE_IMAGE_TYPES.includes(file.type), {
    message: `Only ${ACCEPTED_MOVIE_IMAGE_TYPES.join(", ")} images are allowed.`,
  })
  .optional();

const movieSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(255, "Title must be at most 255 characters"),
  tagline: z
    .string()
    .trim()
    .min(1, "Tagline is required")
    .max(255, "Tagline must be at most 255 characters"),
  overview: z
    .string()
    .max(1000, "Overview must be at most 1000 characters")
    .optional(),
  releaseDate: z.string().optional(),
  runtime: z
    .string()
    .optional()
    .refine(
      (val) => !val || (/^\d+$/.test(val.trim()) && Number(val.trim()) > 0),
      "Runtime must be a positive number of minutes"
    ),
  status: z.enum(MovieStatus),
  genres: z.array(z.enum(Genre)),
  certification: z.enum(MovieCertification),
  originalLanguage: z.enum(Language),
  dubbedLanguages: z.array(z.enum(Language)),
  promoted: z.boolean(),
  trailerUrl: z
    .string()
    .trim()
    .refine(
      (val) => !val || /^https?:\/\/.+/.test(val),
      "Trailer URL must start with http:// or https://"
    )
    .optional(),
  interestCount: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^\d+$/.test(val.trim()),
      "Interest count must be a non-negative integer"
    ),
  poster: optionalImageFileSchema,
  backDrop: z.array(optionalImageFileSchema).optional(),
});

export type MovieFormInput = z.infer<typeof movieSchema>;

export default movieSchema;
