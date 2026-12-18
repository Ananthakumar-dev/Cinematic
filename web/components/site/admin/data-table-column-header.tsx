"use client"

import type { Column, RowData } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"

import type { DataTableFeatures } from "@/components/site/admin/data-table-features"
import { Button } from "@/components/ui/button"

interface DataTableColumnHeaderProps<TData extends RowData, TValue> {
  column: Column<DataTableFeatures, TData, TValue>
  title: string
}

export function DataTableColumnHeader<TData extends RowData, TValue>({
  column,
  title,
}: DataTableColumnHeaderProps<TData, TValue>) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-2 h-8"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {title}
      <ArrowUpDown className="ml-1.5 size-3.5" />
    </Button>
  )
}
