export interface City {
  id: number
  name: string
  slug: string
  state: string
  country: string
  popular: boolean
  active: boolean
  iconUrl?: string | null
  createdAt?: string
  updatedAt?: string
}
