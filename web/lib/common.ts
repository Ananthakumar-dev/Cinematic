export const authSegment = "api/auth";
export const cinemaSegment = "api/cinema";
export const movieSegment = `${cinemaSegment}/movies`;
export const theaterSegment = `${cinemaSegment}/theaters`;
export const citySegment = `${cinemaSegment}/theaters/cities`;
export const screenSegment = `${cinemaSegment}/screens`;

export const userTypes = {
  ADMIN: "admin",
  USER: "user",
} as const;

export const MAX_FILE_SIZE = 1 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];
export const ACCEPTED_MOVIE_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];
