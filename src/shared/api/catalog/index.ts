import { CatalogItem } from '@entities/catalog/model/types'
import { catalogItems, recentVisits, venues, Venue } from './mockData'

export const getCatalogItems = (): CatalogItem[] => catalogItems
export const getRecentVisits = (): CatalogItem[] => recentVisits
export const getVenueById = (id: string): Venue | undefined => venues.find(venue => venue.id === id) ?? venues[0]
export const listVenues = (): Venue[] => venues

export type { Venue, VenueServiceCategory, VenueMaster, VenueReview, VenueWork, VenueProduct } from './mockData'
