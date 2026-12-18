"use client"

import Image from "next/image"
import { createColumnHelper } from "@tanstack/react-table"
import {
  Copy,
  MapPin,
  MoreHorizontal,
  Pencil,
  Star,
  Trash2,
} from "lucide-react"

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
import type { City } from "@/types/city"

export type { City } from "@/types/city"

const columnHelper = createColumnHelper<DataTableFeatures, City>()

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
        aria-label={`Select ${row.original.name}`}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("name", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="City" />
    ),
    cell: ({ row }) => {
      const { name, slug, iconUrl } = row.original
      return (
        <div className="flex items-center gap-3">
          {iconUrl ? (
            <Image
              src={iconUrl}
              alt={name}
              width={32}
              height={32}
              unoptimized
              className="size-8 shrink-0 rounded-md object-cover ring-1 ring-border"
            />
          ) : (
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground ring-1 ring-border">
              <MapPin className="size-4" />
            </div>
          )}
          <div className="min-w-0">
            <div className="truncate font-medium">{name}</div>
            <div className="truncate text-xs text-muted-foreground">
              /{slug}
            </div>
          </div>
        </div>
      )
    },
  }),

  columnHelper.accessor("state", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="State" />
    ),
    cell: ({ getValue }) => (
      <span className="text-muted-foreground">{getValue()}</span>
    ),
  }),

  columnHelper.accessor("country", {
    header: "Country",
    cell: ({ getValue }) => (
      <span className="text-muted-foreground">{getValue()}</span>
    ),
  }),

  columnHelper.accessor("popular", {
    header: "Popular",
    cell: ({ getValue }) =>
      getValue() ? (
        <Badge className="gap-1">
          <Star className="size-3 fill-current" />
          Popular
        </Badge>
      ) : (
        <span className="text-xs text-muted-foreground">Standard</span>
      ),
  }),

  columnHelper.accessor("active", {
    header: "Status",
    cell: ({ getValue }) =>
      getValue() ? (
        <Badge
          variant="outline"
          className="border-emerald-500/20 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
        >
          Active
        </Badge>
      ) : (
        <Badge
          variant="outline"
          className="border-destructive/20 bg-destructive/15 text-destructive"
        >
          Inactive
        </Badge>
      ),
  }),

  columnHelper.display({
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const { slug } = row.original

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
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(slug)}
              >
                <Copy className="size-4" />
                Copy slug
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Pencil className="size-4" />
                Edit city
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2 className="size-4" />
              Delete city
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  }),
])
