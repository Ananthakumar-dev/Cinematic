import { getMovies } from "@/actions/movie";
import { DataTable } from "@/components/site/admin/data-table";
import { columns } from "./columns";

const MoviesTable = async () => {
  const movies = await getMovies();
  return <DataTable columns={columns} data={movies.data || []} />;
};

export default MoviesTable;
