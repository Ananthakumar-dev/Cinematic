"use server";

import { revalidatePath } from "next/cache";

import { movieSegment } from "@/lib/common";
import type { MovieFormInput } from "@/schema/movie";
import type { ApiResponse } from "@/types/api";
import type { Movie } from "@/types/movie";

const MOVIES_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/${movieSegment}`;

function buildMovieFormData(data: MovieFormInput): FormData {
  const formData = new FormData();

  formData.append("title", data.title);
  formData.append("tagline", data.tagline);

  if (data.overview) formData.append("overview", data.overview);
  if (data.releaseDate) formData.append("releaseDate", data.releaseDate);
  if (data.runtime) formData.append("runtime", data.runtime);
  if (data.status) formData.append("status", data.status);
  if (data.certification) formData.append("certification", data.certification);
  if (data.originalLanguage) {
    formData.append("originalLanguage", data.originalLanguage);
  }

  data.genres.forEach((genre) => formData.append("genres", genre));
  data.dubbedLanguages.forEach((lang) =>
    formData.append("dubbedLanguages", lang)
  );

  formData.append("promoted", String(Boolean(data.promoted)));
  if (data.trailerUrl) formData.append("trailerUrl", data.trailerUrl);
  if (data.interestCount) formData.append("interestCount", data.interestCount);

  if (data.poster instanceof File && data.poster.size > 0) {
    formData.append("poster", data.poster);
  }

  if (data.backDrop?.length) {
    data.backDrop.forEach((file) => {
      if (file instanceof File && file.size > 0) {
        formData.append("backDrop", file);
      }
    });
  }

  return formData;
}

function isWrappedApiResponse<T>(
  payload: unknown
): payload is ApiResponse<T> {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "success" in payload &&
    "data" in payload
  );
}

async function parseErrorMessage(
  response: Response,
  fallback: string
): Promise<string> {
  try {
    const body = (await response.json()) as { message?: string };
    return body?.message || fallback;
  } catch {
    return fallback;
  }
}

async function handleJsonResponse<T>(
  response: Response,
  fallbackError: string
): Promise<ApiResponse<T | null>> {
  if (!response.ok) {
    return {
      success: false,
      message: await parseErrorMessage(response, fallbackError),
      data: null,
    };
  }

  const payload: unknown = await response.json();
  if (isWrappedApiResponse<T>(payload)) {
    return payload;
  }

  return {
    success: true,
    message: "OK",
    data: payload as T,
  };
}

export async function getMovies(): Promise<ApiResponse<Movie[]>> {
  const response = await fetch(MOVIES_BASE_URL, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(response, "Failed to get movies. Try again later.")
    );
  }

  const payload: unknown = await response.json();
  if (isWrappedApiResponse<Movie[]>(payload)) {
    return payload;
  }

  return {
    success: true,
    message: "OK",
    data: Array.isArray(payload) ? (payload as Movie[]) : [],
  };
}

export async function getMovieById(
  id: number
): Promise<ApiResponse<Movie | null>> {
  const response = await fetch(`${MOVIES_BASE_URL}/${id}`, {
    method: "GET",
    cache: "no-store",
  });

  return handleJsonResponse<Movie>(
    response,
    "Failed to fetch movie details. Try again later."
  );
}

export async function addMovie(
  data: MovieFormInput
): Promise<ApiResponse<Movie | null>> {
  const response = await fetch(`${MOVIES_BASE_URL}/add`, {
    method: "POST",
    body: buildMovieFormData(data),
  });

  const result = await handleJsonResponse<Movie>(
    response,
    "Failed to add movie. Try again later."
  );

  if (result.success) {
    revalidatePath("/admin/movies");
  }
  return result;
}

export async function updateMovie(
  id: number,
  data: MovieFormInput
): Promise<ApiResponse<Movie | null>> {
  const response = await fetch(`${MOVIES_BASE_URL}/update/${id}`, {
    method: "PUT",
    body: buildMovieFormData(data),
  });

  const result = await handleJsonResponse<Movie>(
    response,
    "Failed to update movie. Try again later."
  );

  if (result.success) {
    revalidatePath("/admin/movies");
    revalidatePath(`/admin/movies/${id}/edit`);
  }
  return result;
}

export async function deleteMovie(
  id: number
): Promise<ApiResponse<string | null>> {
  const response = await fetch(`${MOVIES_BASE_URL}/delete/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    return {
      success: false,
      message: await parseErrorMessage(
        response,
        "Failed to delete movie. Try again later."
      ),
      data: null,
    };
  }

  const contentType = response.headers.get("content-type") ?? "";
  let message = "Movie deleted successfully";

  if (contentType.includes("application/json")) {
    const payload: unknown = await response.json();
    if (isWrappedApiResponse<string>(payload)) {
      revalidatePath("/admin/movies");
      return payload;
    }
  } else {
    const text = await response.text();
    if (text) message = text;
  }

  revalidatePath("/admin/movies");
  return {
    success: true,
    message,
    data: message,
  };
}
