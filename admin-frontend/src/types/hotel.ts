export type HotelType = "Hotel" | "Resort" | "Villa" | "Boutique" | "Homestay";
export type HotelStatus = "Available" | "Draft" | "Disabled";

export interface DestinationOption {
  id: string;
  name: string;
}

export interface HotelRoom {
  id: string;
  name: string;
  maxGuests: number;
  bedType: string;
  pricePerNightUsd: number;
  count: number;
  facilities: string[];
}

export interface Hotel {
  id: string;
  name: string;
  destinationId: string;
  destinationName: string;
  type: HotelType;
  starRating: number;
  pricePerNightUsd: number; // Base / starting price
  availableRooms: number;   // Total room count
  distanceLabel: string;
  amenities: string[];      // Property-level amenities
  rooms: HotelRoom[];       // Room types & room-specific facilities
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
  rooms: HotelRoom[];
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

export const ROOM_FACILITY_OPTIONS = [
  "AC",
  "Private Balcony",
  "Sea View",
  "Mountain View",
  "Bathtub",
  "Mini Bar",
  "Safe",
];

// Replace with destinations from your Spring Boot /api/admin/destinations endpoint when wiring APIs
export const DESTINATION_OPTIONS: DestinationOption[] = [
  { id: "DST-01", name: "Sigiriya Lion Rock" },
  { id: "DST-02", name: "Ella & Nine Arches" },
  { id: "DST-03", name: "Galle Dutch Fort" },
  { id: "DST-04", name: "Mirissa Beach" },
];

export const HOTEL_FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='360' viewBox='0 0 600 360'%3E%3Crect width='600' height='360' fill='%23ecfccb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2314532d' font-family='sans-serif' font-size='22' font-weight='600'%3ECeylon Compass Hotel%3C/text%3E%3C/svg%3E";