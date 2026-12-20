import { DataTable } from "@/components/site/admin/data-table";
import { columns } from "./columns";
import type { City } from "@/types/city";
import PageHeader from "@/components/site/admin/page-header";

const cities: City[] = [];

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

      <DataTable columns={columns} data={cities} />
    </div>
  );
};

export default CitiesPage;
