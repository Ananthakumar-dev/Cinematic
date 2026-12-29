"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { createColumnHelper } from "@tanstack/react-table"
import {
  Copy,
  ExternalLink,
  Film,
  MoreHorizontal,
  Pencil,
  Star,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"

import { deleteMovie } from "@/actions/movie"
import { DataTableColumnHeader } from "@/components/site/admin/data-table-column-header"
import { DataTableFeatures } from "@/components/site/admin/data-table-features"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { formatMovieEnumLabel, MovieStatus } from "@/enums/movie"
import type { Movie } from "@/types/movie"

export type { Movie } from "@/types/movie"
export * from "@/enums/movie"

const STATUS_BADGE_CLASSES: Record<MovieStatus, string> = {
  [MovieStatus.RELEASED]:
    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  [MovieStatus.NOT_RELEASED]:
    "bg-sky-500/15 text-sky-700 dark:text-sky-400 border-sky-500/20",
  [MovieStatus.IN_PRODUCTION]:
    "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/20",
  [MovieStatus.POST_PRODUCTION]:
    "bg-violet-500/15 text-violet-700 dark:text-violet-400 border-violet-500/20",
  [MovieStatus.POSTPONED]:
    "bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/20",
  [MovieStatus.CANCELLED]:
    "bg-destructive/15 text-destructive border-destructive/20",
}

function formatRuntime(minutes: number | null): string {
  if (!minutes || minutes <= 0) return "—"
  const hrs = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hrs === 0) return `${mins}m`
  return mins === 0 ? `${hrs}h` : `${hrs}h ${mins}m`
}

function formatDate(dateString: string | null): string {
  if (!dateString) return "—"
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

const columnHelper = createColumnHelper<DataTableFeatures, Movie>()

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() &&
          !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label={`Select ${row.original.title}`}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("title", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Movie" />
    ),
    cell: ({ row }) => {
      const { title, slug, posterUrl } = row.original
      return (
        <div className="flex items-center gap-3">
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={title}
              width={32}
              height={44}
              unoptimized
              className="h-11 w-8 shrink-0 rounded object-cover ring-1 ring-border"
            />
          ) : (
            <div className="flex h-11 w-8 shrink-0 items-center justify-center rounded bg-muted text-muted-foreground ring-1 ring-border">
              <Film className="size-4" />
            </div>
          )}
          <div className="min-w-0">
            <div className="truncate font-medium">{title}</div>
            <div className="truncate text-xs text-muted-foreground">
              /{slug}
            </div>
          </div>
        </div>
      )
    },
  }),

  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue()
      return (
        <Badge variant="outline" className={STATUS_BADGE_CLASSES[status]}>
          {formatMovieEnumLabel(status)}
        </Badge>
      )
    },
  }),

  columnHelper.accessor("certification", {
    header: "Cert",
    cell: ({ getValue }) => (
      <Badge variant="outline">{formatMovieEnumLabel(getValue())}</Badge>
    ),
  }),

  columnHelper.accessor("genres", {
    header: "Genres",
    enableSorting: false,
    cell: ({ getValue }) => {
      const genres = getValue() ?? []
      if (genres.length === 0) {
        return <span className="text-muted-foreground">—</span>
      }
      const visible = genres.slice(0, 2)
      const remaining = genres.length - visible.length
      return (
        <div className="flex flex-wrap items-center gap-1">
          {visible.map((genre) => (
            <Badge key={genre} variant="secondary" className="font-normal">
              {formatMovieEnumLabel(genre)}
            </Badge>
          ))}
          {remaining > 0 && (
            <Badge variant="outline" className="font-normal">
              +{remaining}
            </Badge>
          )}
        </div>
      )
    },
  }),

  columnHelper.accessor("originalLanguage", {
    header: "Language",
    cell: ({ row, getValue }) => {
      const dubbedCount = row.original.dubbedLanguages?.length ?? 0
      return (
        <div className="space-y-0.5">
          <div className="text-sm font-medium">
            {formatMovieEnumLabel(getValue())}
          </div>
          {dubbedCount > 0 && (
            <div className="text-xs text-muted-foreground">
              +{dubbedCount} dubbed
            </div>
          )}
        </div>
      )
    },
  }),

  columnHelper.accessor("runtime", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Runtime" />
    ),
    cell: ({ getValue }) => (
      <span className="tabular-nums text-muted-foreground">
        {formatRuntime(getValue())}
      </span>
    ),
  }),

  columnHelper.accessor("releaseDate", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Release Date" />
    ),
    cell: ({ getValue }) => (
      <span className="whitespace-nowrap text-muted-foreground">
        {formatDate(getValue())}
      </span>
    ),
  }),

  columnHelper.accessor("promoted", {
    header: "Promoted",
    cell: ({ getValue }) =>
      getValue() ? (
        <Badge className="gap-1">
          <Star className="size-3 fill-current" />
          Featured
        </Badge>
      ) : (
        <span className="text-xs text-muted-foreground">Standard</span>
      ),
  }),

  columnHelper.accessor("interestCount", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Interest" />
    ),
    cell: ({ getValue }) => (
      <span className="tabular-nums font-medium">
        {(getValue() ?? 0).toLocaleString()}
      </span>
    ),
  }),

  columnHelper.display({
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => <MovieRowActions movie={row.original} />,
  }),
])

function MovieRowActions({ movie }: { movie: Movie }) {
  const router = useRouter()

  const handleDelete = async () => {
    try {
      const result = await deleteMovie(movie.id)
      if (!result.success) {
        toast.error(result.message || "Failed to delete movie")
        return
      }
      toast.success(result.message || "Movie deleted successfully")
      router.refresh()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete movie"
      )
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-sm">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="size-4" />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() => {
              navigator.clipboard.writeText(movie.slug)
              toast.success("Slug copied")
            }}
          >
            <Copy className="size-4" />
            Copy slug
          </DropdownMenuItem>
          {movie.trailerUrl && (
            <DropdownMenuItem
              onClick={() =>
                window.open(movie.trailerUrl!, "_blank", "noopener,noreferrer")
              }
            >
              <ExternalLink className="size-4" />
              Watch trailer
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            onClick={() => router.push(`/admin/movies/${movie.id}/edit`)}
          >
            <Pencil className="size-4" />
            Edit movie
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={handleDelete}>
          <Trash2 className="size-4" />
          Delete movie
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
