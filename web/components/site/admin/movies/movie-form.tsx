"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { addMovie, updateMovie } from "@/actions/movie";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  formatMovieEnumLabel,
  Genre,
  Language,
  MovieCertification,
  MovieStatus,
} from "@/enums/movie";
import { ACCEPTED_MOVIE_IMAGE_TYPES } from "@/lib/common";
import { cn } from "@/lib/utils";
import movieSchema, { type MovieFormInput } from "@/schema/movie";
import type { Movie } from "@/types/movie";

interface MovieFormProps {
  movie?: Movie;
}

const STATUS_OPTIONS = Object.values(MovieStatus).map((value) => ({
  value,
  label: formatMovieEnumLabel(value),
}));

const CERTIFICATION_OPTIONS = Object.values(MovieCertification).map(
  (value) => ({
    value,
    label: formatMovieEnumLabel(value),
  })
);

const LANGUAGE_OPTIONS = Object.values(Language).map((value) => ({
  value,
  label: formatMovieEnumLabel(value),
}));

const GENRE_OPTIONS = Object.values(Genre);

export function MovieForm({ movie }: MovieFormProps) {
  const router = useRouter();
  const isEditing = Boolean(movie);

  const form = useForm<MovieFormInput>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      title: movie?.title ?? "",
      tagline: movie?.tagline ?? "",
      overview: movie?.overview ?? "",
      releaseDate: movie?.releaseDate ?? "",
      runtime: movie?.runtime != null ? String(movie.runtime) : "",
      status: movie?.status ?? MovieStatus.NOT_RELEASED,
      genres: movie?.genres ?? [],
      certification: movie?.certification ?? MovieCertification.UA,
      originalLanguage: movie?.originalLanguage ?? Language.ENGLISH,
      dubbedLanguages: movie?.dubbedLanguages ?? [],
      promoted: movie?.promoted ?? false,
      trailerUrl: movie?.trailerUrl ?? "",
      interestCount:
        movie?.interestCount != null ? String(movie.interestCount) : "0",
      poster: undefined,
      backDrop: undefined,
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  const onSubmit = async (data: MovieFormInput) => {
    try {
      const result = isEditing
        ? await updateMovie(movie!.id, data)
        : await addMovie(data);

      if (!result.success) {
        toast.error(result.message || "Something went wrong");
        return;
      }

      toast.success(
        isEditing ? "Movie updated successfully" : "Movie added successfully"
      );
      router.push("/admin/movies");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save movie"
      );
    }
  };

  return (
    <Card className="mx-auto w-full max-w-3xl">
      <CardHeader>
        <CardTitle>{isEditing ? "Edit Movie" : "Add Movie"}</CardTitle>
        <CardDescription>
          {isEditing
            ? "Update movie metadata, languages, and media assets."
            : "Create a new movie entry for scheduling theaters and shows."}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id="movie-form"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6"
        >
          <FieldGroup>
            {/* Title & Tagline */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Controller
                name="title"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-title">Title</FieldLabel>
                    <Input
                      {...field}
                      id="form-movie-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. Interstellar"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="tagline"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-tagline">
                      Tagline
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-movie-tagline"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. Mankind was born on Earth..."
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            {/* Overview */}
            <Controller
              name="overview"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-movie-overview">Overview</FieldLabel>
                  <Textarea
                    {...field}
                    value={field.value ?? ""}
                    id="form-movie-overview"
                    aria-invalid={fieldState.invalid}
                    placeholder="Brief synopsis of the movie..."
                    rows={3}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Release Date, Runtime, Interest Count */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Controller
                name="releaseDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-release-date">
                      Release Date
                    </FieldLabel>
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      type="date"
                      id="form-movie-release-date"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="runtime"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-runtime">
                      Runtime (mins)
                    </FieldLabel>
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      type="number"
                      min={1}
                      id="form-movie-runtime"
                      aria-invalid={fieldState.invalid}
                      placeholder="148"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="interestCount"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-interest">
                      Interest Count
                    </FieldLabel>
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      type="number"
                      min={0}
                      id="form-movie-interest"
                      aria-invalid={fieldState.invalid}
                      placeholder="0"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            {/* Status, Certification, Original Language */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Controller
                name="status"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-status">Status</FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      items={STATUS_OPTIONS}
                      onValueChange={(value) => field.onChange(value)}
                    >
                      <SelectTrigger
                        id="form-movie-status"
                        aria-invalid={fieldState.invalid}
                        className="w-full"
                      >
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUS_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="certification"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-cert">
                      Certification
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      items={CERTIFICATION_OPTIONS}
                      onValueChange={(value) => field.onChange(value)}
                    >
                      <SelectTrigger
                        id="form-movie-cert"
                        aria-invalid={fieldState.invalid}
                        className="w-full"
                      >
                        <SelectValue placeholder="Select certification" />
                      </SelectTrigger>
                      <SelectContent>
                        {CERTIFICATION_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="originalLanguage"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-language">
                      Original Language
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      items={LANGUAGE_OPTIONS}
                      onValueChange={(value) => field.onChange(value)}
                    >
                      <SelectTrigger
                        id="form-movie-language"
                        aria-invalid={fieldState.invalid}
                        className="w-full"
                      >
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        {LANGUAGE_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            {/* Genres Multi-select Toggle Pills */}
            <Controller
              name="genres"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Genres</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {GENRE_OPTIONS.map((genre) => {
                      const selected = field.value.includes(genre);
                      return (
                        <Button
                          key={genre}
                          type="button"
                          size="xs"
                          variant={selected ? "default" : "outline"}
                          onClick={() => {
                            const next = selected
                              ? field.value.filter((item) => item !== genre)
                              : [...field.value, genre];
                            field.onChange(next);
                          }}
                        >
                          {formatMovieEnumLabel(genre)}
                        </Button>
                      );
                    })}
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Dubbed Languages Multi-select Toggle Pills */}
            <Controller
              name="dubbedLanguages"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Dubbed Languages</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGE_OPTIONS.map((lang) => {
                      const selected = field.value.includes(lang.value);
                      return (
                        <Button
                          key={lang.value}
                          type="button"
                          size="xs"
                          variant={selected ? "default" : "outline"}
                          onClick={() => {
                            const next = selected
                              ? field.value.filter(
                                  (item) => item !== lang.value
                                )
                              : [...field.value, lang.value];
                            field.onChange(next);
                          }}
                        >
                          {lang.label}
                        </Button>
                      );
                    })}
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Trailer URL & Promoted */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
              <Controller
                name="trailerUrl"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-trailer">
                      Trailer URL
                    </FieldLabel>
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      type="url"
                      id="form-movie-trailer"
                      aria-invalid={fieldState.invalid}
                      placeholder="https://youtube.com/watch?v=..."
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="promoted"
                control={form.control}
                render={({ field }) => (
                  <Field
                    orientation="horizontal"
                    className="justify-between rounded-lg border px-3 py-2"
                  >
                    <div className="space-y-0.5">
                      <FieldLabel htmlFor="form-movie-promoted">
                        Featured / Promoted
                      </FieldLabel>
                      <FieldDescription>
                        Highlight this movie in hero &amp; recommended slots.
                      </FieldDescription>
                    </div>
                    <Switch
                      id="form-movie-promoted"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </Field>
                )}
              />
            </div>

            <Separator />

            {/* Media Uploads (Optional on both Add & Edit) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Controller
                name="poster"
                control={form.control}
                render={({
                  field: { name, onBlur, onChange, ref, disabled },
                  fieldState,
                }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-poster">
                      Poster Image (Optional)
                    </FieldLabel>
                    <Input
                      name={name}
                      ref={ref}
                      disabled={disabled}
                      onBlur={onBlur}
                      type="file"
                      id="form-movie-poster"
                      accept={ACCEPTED_MOVIE_IMAGE_TYPES.join(",")}
                      aria-invalid={fieldState.invalid}
                      onChange={(e) => onChange(e.target.files?.[0])}
                    />
                    <FieldDescription>
                      {movie?.posterUrl
                        ? `Current poster: ${movie.posterUrl}. Upload to replace.`
                        : "Vertical poster (JPEG, PNG, or WEBP, max 1MB)."}
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="backDrop"
                control={form.control}
                render={({
                  field: { name, onBlur, onChange, ref, disabled },
                  fieldState,
                }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-movie-backdrop">
                      Backdrop Images (Optional)
                    </FieldLabel>
                    <Input
                      name={name}
                      ref={ref}
                      disabled={disabled}
                      onBlur={onBlur}
                      type="file"
                      multiple
                      id="form-movie-backdrop"
                      accept={ACCEPTED_MOVIE_IMAGE_TYPES.join(",")}
                      aria-invalid={fieldState.invalid}
                      onChange={(e) => {
                        const files = Array.from(e.target.files ?? []);
                        onChange(files.length > 0 ? files : undefined);
                      }}
                    />
                    <FieldDescription>
                      {movie?.backDropUrl?.length
                        ? `${movie.backDropUrl.length} existing backdrop(s). Upload to replace.`
                        : "Wide banner images (JPEG, PNG, or WEBP, max 1MB each)."}
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-between">
        <Link
          href="/admin/movies"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Cancel
        </Link>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={() => form.reset()}
          >
            Reset
          </Button>
          <Button type="submit" form="movie-form" disabled={isSubmitting}>
            {isSubmitting
              ? isEditing
                ? "Updating..."
                : "Saving..."
              : isEditing
                ? "Update Movie"
                : "Add Movie"}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
