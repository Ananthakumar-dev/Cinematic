import PageHeader from "@/components/site/admin/page-header";
import { Suspense } from "react";
import CitiesTable from "./cities-table";
import { TableSkeleton } from "@/components/site/admin/data-table-skeleton";

const CitiesPage = () => {
  return (
    <div className="space-y-4">
      <PageHeader
        title="cities"
        desc="Manage cities where theaters and shows operate."
        addButton={{
          label: "Add City",
          href: "/admin/theaters/cities/add",
        }}
      />

      <Suspense fallback={<TableSkeleton />}>
        <CitiesTable />
      </Suspense>
    </div>
  );
};

export default CitiesPage;
