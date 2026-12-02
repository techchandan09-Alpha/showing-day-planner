
export interface City {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export const CITIES: City[] = [
  {
    id: "brampton",
    name: "Brampton",
    latitude: 43.7315,
    longitude: -79.7624,
    timezone: "America/Toronto",
  },
  {
    id: "mississauga",
    name: "Mississauga",
    latitude: 43.589,
    longitude: -79.6441,
    timezone: "America/Toronto",
  },
  {
    id: "toronto",
    name: "Toronto",
    latitude: 43.6532,
    longitude: -79.3832,
    timezone: "America/Toronto",
  },
  {
    id: "vaughan",
    name: "Vaughan",
    latitude: 43.8563,
    longitude: -79.5085,
    timezone: "America/Toronto",
  },
  {
    id: "oakville",
    name: "Oakville",
    latitude: 43.4675,
    longitude: -79.6877,
    timezone: "America/Toronto",
  },
  {
    id: "milton",
    name: "Milton",
    latitude: 43.5183,
    longitude: -79.8774,
    timezone: "America/Toronto",
  },
];

export const DEFAULT_CITY = CITIES.find(
  (city) => city.id === "toronto"
)!;
