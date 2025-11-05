export type CatalogItem = {
  id: string
  name: string
  image: string
  rating: number
  ratingsCount: number
  bookings: number
  comments: number
  address: string
  tags: string[]
  type: 'place' | 'master'
  isNew?: boolean
}
