import { Suspense } from "react";

import { TableSkeleton } from "@/components/site/admin/data-table-skeleton";
import PageHeader from "@/components/site/admin/page-header";
import MoviesTable from "./movies-table";

const MoviesPage = () => {
  return (
    <div className="space-y-4">
      <PageHeader
        title="movies"
        desc="Manage movies available in the platform."
        addButton={{
          label: "Add Movie",
          href: "/admin/movies/add",
        }}
      />

      <Suspense fallback={<TableSkeleton columns={8} rows={8} />}>
        <MoviesTable />
      </Suspense>
    </div>
  );
};

export default MoviesPage;
