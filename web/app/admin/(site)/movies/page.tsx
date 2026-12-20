import { DataTable } from "@/components/site/admin/data-table";
import { columns, Movie } from "./columns";
import PageHeader from "@/components/site/admin/page-header";

const movies: Movie[] = [];

const page = () => {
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

      <DataTable columns={columns} data={movies} />
    </div>
  );
};

export default page;
