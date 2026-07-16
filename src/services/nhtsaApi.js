import axios from 'axios'

// NHTSA vPIC API
// Resource: Vehicle Makes, Models, Types
// Root URL: https://vpic.nhtsa.dot.gov/api
// Method: GET — No API key required (US government public API)
// Response: JSON
const ROOT = 'https://vpic.nhtsa.dot.gov/api/vehicles'

// Curated list of well-known consumer car brands.
// The NHTSA GetAllMakes endpoint returns 12,000+ entries including obscure
// commercial manufacturers — filtering client-side gives a much better UX.
const KNOWN_MAKES = [
  'Acura', 'Alfa Romeo', 'Aston Martin', 'Audi', 'Bentley', 'BMW',
  'Bugatti', 'Buick', 'Cadillac', 'Chevrolet', 'Chrysler', 'Dodge',
  'Ferrari', 'Fiat', 'Ford', 'Genesis', 'GMC', 'Honda', 'Hyundai',
  'Infiniti', 'Jaguar', 'Jeep', 'Kia', 'Lamborghini', 'Land Rover',
  'Lexus', 'Lincoln', 'Lotus', 'Maserati', 'Mazda', 'McLaren',
  'Mercedes-Benz', 'MINI', 'Mitsubishi', 'Nissan', 'Pagani', 'Pontiac',
  'Porsche', 'Ram', 'Rolls-Royce', 'Subaru', 'Tesla', 'Toyota',
  'Volkswagen', 'Volvo',
]

/**
 * Return the curated list of consumer car brands.
 * Models and vehicle types are still fetched live from NHTSA.
 */
export async function getMakes() {
  return KNOWN_MAKES.map((name, i) => ({ makeId: i, makeName: name }))
}

/**
 * Fetch all models for a given make from NHTSA.
 * Path: /GetModelsForMake/{make}?format=json
 * Returns array of model name strings, capped at 80.
 */
export async function getModels(make) {
  if (!make) throw new Error('Make is required.')
  try {
    const { data } = await axios.get(
      `${ROOT}/GetModelsForMake/${encodeURIComponent(make)}`,
      { params: { format: 'json' }, timeout: 12000 }
    )
    const results = data?.Results ?? []
    return results
      .map((r) => r.Model_Name)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))
      .slice(0, 80)
  } catch {
    throw new Error(`Could not load models for ${make}.`)
  }
}

/**
 * Fetch vehicle types for a given make (Sedan, SUV, Truck, etc.).
 * Path: /GetVehicleTypesForMake/{make}?format=json
 * Returns array of vehicle type name strings.
 */
export async function getVehicleTypes(make) {
  if (!make) return []
  try {
    const { data } = await axios.get(
      `${ROOT}/GetVehicleTypesForMake/${encodeURIComponent(make)}`,
      { params: { format: 'json' }, timeout: 12000 }
    )
    const results = data?.Results ?? []
    return results.map((r) => r.VehicleTypeName).filter(Boolean)
  } catch {
    return []
  }
}
