import { DataTable } from "@/components/site/admin/data-table";
import { columns, Movie } from "./columns";

const movies: Movie[] = [];

const page = () => {
  return (
    <div>
      <DataTable columns={columns} data={movies} />
    </div>
  );
};

export default page;
