import { IAirportsResponse } from "api/flights/interfaces"

const SEARCH_FIELDS = ["name", "city", "iata"] as const

export const searchAirports = (airports: IAirportsResponse[], query: string): IAirportsResponse[] => {
  if (!query || query.length < 2) return []
  
  const normalizedQuery = query.toLowerCase().trim()
  
  const uniqueResults = new Map<string, IAirportsResponse>()
  
  const startsWithResults = new Set<string>()
  
  for (const airport of airports) {
    for (const field of SEARCH_FIELDS) {
      const value = airport[field]?.toLowerCase()
      if (!value) continue
      
      if (value === normalizedQuery || value.startsWith(normalizedQuery)) {
        uniqueResults.set(airport.fs, airport)
        startsWithResults.add(airport.fs)
        break
      }
    }
    
    if (startsWithResults.size >= 15) break
  }
  
  if (uniqueResults.size < 15) {
    for (const airport of airports) {
      if (startsWithResults.has(airport.fs)) continue
      
      for (const field of SEARCH_FIELDS) {
        const value = airport[field]?.toLowerCase()
        if (!value) continue
        
        if (value.includes(normalizedQuery)) {
          uniqueResults.set(airport.fs, airport)
          break
        }
      }
      
      if (uniqueResults.size >= 15) break
    }
  }
  
  return Array.from(uniqueResults.values()).sort((a, b) => {
    const aStartsWith = startsWithResults.has(a.fs)
    const bStartsWith = startsWithResults.has(b.fs)
    
    if (aStartsWith && !bStartsWith) return -1
    if (!aStartsWith && bStartsWith) return 1
    
    return a.name.length - b.name.length
  })
}