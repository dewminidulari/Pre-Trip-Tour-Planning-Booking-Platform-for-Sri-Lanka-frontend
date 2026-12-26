export type HotelType = "Hotel" | "Resort" | "Villa" | "Boutique" | "Homestay";
export type HotelStatus = "Available" | "Draft" | "Disabled";

export interface Hotel {
  id: string;
  name: string;
  destinationId: string;
  destinationName: string;
  type: HotelType;
  starRating: number;
  pricePerNightUsd: number;
  availableRooms: number;
  distanceLabel: string;
  amenities: string[];
  status: HotelStatus;
  images: string[];
}

export interface HotelFormValues {
  name: string;
  destinationId: string;
  type: HotelType;
  starRating: string;
  pricePerNightUsd: string;
  availableRooms: string;
  distanceLabel: string;
  amenities: string[];
  status: Exclude<HotelStatus, "Disabled">;
  imageInput: string;
  images: string[];
}

export const AMENITY_OPTIONS = [
  "Free Wi-Fi",
  "Pool",
  "Breakfast",
  "AC",
  "Airport Shuttle",
  "Parking",
];

// Later replace with destinations fetched from your Spring Boot backend
export const DESTINATION_OPTIONS = [
  { id: "DST-01", name: "Sigiriya Lion Rock" },
  { id: "DST-02", name: "Ella & Nine Arches" },
  { id: "DST-03", name: "Galle Dutch Fort" },
];

export const HOTEL_FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='360' viewBox='0 0 600 360'%3E%3Crect width='600' height='360' fill='%23ecfccb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2314532d' font-family='sans-serif' font-size='22' font-weight='600'%3ECeylon Compass Hotel%3C/text%3E%3C/svg%3E";