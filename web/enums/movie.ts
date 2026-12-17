export enum MovieStatus {
  RELEASED = "RELEASED",
  NOT_RELEASED = "NOT_RELEASED",
  CANCELLED = "CANCELLED",
  POSTPONED = "POSTPONED",
  IN_PRODUCTION = "IN_PRODUCTION",
  POST_PRODUCTION = "POST_PRODUCTION",
}

export enum Genre {
  ADVENTURE = "ADVENTURE",
  COMEDY = "COMEDY",
  DRAMA = "DRAMA",
  FANTASY = "FANTASY",
  HORROR = "HORROR",
  MYSTERY = "MYSTERY",
  ROMANCE = "ROMANCE",
  SCI_FI = "SCI_FI",
  THRILLER = "THRILLER",
  ACTION = "ACTION",
  ANIMATION = "ANIMATION",
  DOCUMENTARY = "DOCUMENTARY",
  MUSICAL = "MUSICAL",
  WESTERN = "WESTERN",
  BIOGRAPHY = "BIOGRAPHY",
  HISTORY = "HISTORY",
  CRIME = "CRIME",
  FAMILY = "FAMILY",
  ADULT = "ADULT",
  OTHER = "OTHER",
}

export enum MovieCertification {
  U = "U",
  UA = "UA",
  A = "A",
  R = "R",
  THIRTEEN_PLUS = "THIRTEEN_PLUS",
  SIXTEEN_PLUS = "SIXTEEN_PLUS",
  EIGHTEEN_PLUS = "EIGHTEEN_PLUS",
  UA_THIRTEEN_PLUS = "UA_THIRTEEN_PLUS",
  UA_SIXTEEN_PLUS = "UA_SIXTEEN_PLUS",
  UA_EIGHTEEN_PLUS = "UA_EIGHTEEN_PLUS",
  Not_Certified = "Not_Certified",
}

export enum Language {
  TAMIL = "TAMIL",
  ENGLISH = "ENGLISH",
  MALAYALAM = "MALAYALAM",
  HINDI = "HINDI",
  TELUGU = "TELUGU",
  KANNADA = "KANNADA",
}

const ENUM_LABEL_OVERRIDES: Record<string, string> = {
  [Genre.SCI_FI]: "Science Fiction",
  [MovieCertification.U]: "U",
  [MovieCertification.UA]: "U/A",
  [MovieCertification.A]: "A",
  [MovieCertification.R]: "R",
  [MovieCertification.THIRTEEN_PLUS]: "13+",
  [MovieCertification.SIXTEEN_PLUS]: "16+",
  [MovieCertification.EIGHTEEN_PLUS]: "18+",
  [MovieCertification.UA_THIRTEEN_PLUS]: "U/A 13+",
  [MovieCertification.UA_SIXTEEN_PLUS]: "U/A 16+",
  [MovieCertification.UA_EIGHTEEN_PLUS]: "U/A 18+",
  [MovieCertification.Not_Certified]: "Not Certified",
  [MovieStatus.RELEASED]: "Released",
  [MovieStatus.NOT_RELEASED]: "Not Released",
  [MovieStatus.CANCELLED]: "Cancelled",
  [MovieStatus.POSTPONED]: "Postponed",
  [MovieStatus.IN_PRODUCTION]: "In Production",
  [MovieStatus.POST_PRODUCTION]: "Post Production",
}

/**
 * Formats an enum constant (e.g. `IN_PRODUCTION` -> `"In Production"`)
 * while respecting custom display labels (e.g. `SCI_FI`, certifications).
 */
export function formatMovieEnumLabel(value: string): string {
  if (value in ENUM_LABEL_OVERRIDES) {
    return ENUM_LABEL_OVERRIDES[value]
  }
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}
