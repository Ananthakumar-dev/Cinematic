import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getMovieById } from "@/actions/movie";
import { MovieForm } from "@/components/site/admin/movies/movie-form";
import { Skeleton } from "@/components/ui/skeleton";

async function EditMovieContent({ id }: { id: string }) {
  const movieId = Number(id);
  if (!Number.isInteger(movieId) || movieId <= 0) {
    notFound();
  }

  const result = await getMovieById(movieId);
  if (!result.success || !result.data) {
    notFound();
  }

  return <MovieForm movie={result.data} />;
}

export default async function EditMoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-3xl space-y-4 rounded-xl border p-6">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-72" />
          <Skeleton className="h-64 w-full" />
        </div>
      }
    >
      <EditMovieContent id={id} />
    </Suspense>
  );
}
