import { DataTable } from "@/components/site/admin/data-table"
import { columns, type City } from "./columns"

const cities: City[] = [
  {
    id: 1,
    name: "Chennai",
    slug: "chennai",
    state: "Tamil Nadu",
    country: "India",
    popular: true,
    active: true,
  },
  {
    id: 2,
    name: "Bengaluru",
    slug: "bengaluru",
    state: "Karnataka",
    country: "India",
    popular: true,
    active: true,
  },
  {
    id: 3,
    name: "Mumbai",
    slug: "mumbai",
    state: "Maharashtra",
    country: "India",
    popular: true,
    active: true,
  },
  {
    id: 4,
    name: "Kochi",
    slug: "kochi",
    state: "Kerala",
    country: "India",
    popular: false,
    active: true,
  },
]

const CitiesPage = () => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Cities</h1>
        <p className="text-sm text-muted-foreground">
          Manage cities where theaters and shows operate.
        </p>
      </div>

      <DataTable columns={columns} data={cities} />
    </div>
  )
}

export default CitiesPage
