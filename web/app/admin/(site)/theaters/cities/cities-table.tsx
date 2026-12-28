import { getCities } from "@/actions/city";
import { DataTable } from "@/components/site/admin/data-table";
import { ApiResponse } from "@/types/api";
import { City } from "@/types/city";
import { columns } from "./columns";

const CitiesTable = async () => {
  const cities: ApiResponse<City[]> = await getCities();
  return <DataTable columns={columns} data={cities.data || []} />;
};

export default CitiesTable;
