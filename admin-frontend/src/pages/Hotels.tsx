import { useMemo, useState, type SyntheticEvent } from "react";
import {
  FiPlus,
  FiSearch,
  FiMapPin,
  FiStar,
  FiEdit2,
  FiTrash2,
  FiSlash,
  FiCheckCircle,
} from "react-icons/fi";
import HotelFormModal from "../components/hotels/HotelFormModal";
import {
  DESTINATION_OPTIONS,
  HOTEL_FALLBACK_IMAGE,
  type Hotel,
  type HotelFormValues,
} from "../types/hotel";
import "../css/Destinations.css";
import "../css/Hotels.css";

const initialHotels: Hotel[] = [
  {
    id: "HTL-01",
    name: "Hotel Sigiriya",
    destinationId: "DST-01",
    destinationName: "Sigiriya Lion Rock",
    type: "Resort",
    starRating: 4,
    pricePerNightUsd: 110,
    availableRooms: 8,
    distanceLabel: "1.2 km away",
    amenities: ["Free Wi-Fi", "Pool", "Breakfast"],
    rooms: [
      {
        id: "RM-01",
        name: "Deluxe Rock View",
        maxGuests: 2,
        bedType: "1 King Bed",
        pricePerNightUsd: 110,
        count: 8,
        facilities: ["AC", "Private Balcony", "Safe"],
      },
    ],
    status: "Available",
    images: ["/images/hotel-sigiriya.jpg"],
  },
  {
    id: "HTL-02",
    name: "98 Acres Resort & Spa",
    destinationId: "DST-02",
    destinationName: "Ella & Nine Arches",
    type: "Resort",
    starRating: 5,
    pricePerNightUsd: 240,
    availableRooms: 4,
    distanceLabel: "2.0 km away",
    amenities: ["Free Wi-Fi", "Pool", "Airport Shuttle"],
    rooms: [
      {
        id: "RM-02",
        name: "Garden Chalet",
        maxGuests: 2,
        bedType: "1 King Bed",
        pricePerNightUsd: 240,
        count: 4,
        facilities: ["AC", "Private Balcony", "Mountain View", "Bathtub"],
      },
    ],
    status: "Available",
    images: ["/images/98-acres.jpg"],
  },
];

function handleImgError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = HOTEL_FALLBACK_IMAGE;
}

export default function Hotels() {
  const [hotels, setHotels] = useState<Hotel[]>(initialHotels);
  const [query, setQuery] = useState("");
  const [destinationFilter, setDestinationFilter] = useState("ALL");
  const [formOpen, setFormOpen] = useState(false);
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hotels.filter((h) => {
      const matchDest =
        destinationFilter === "ALL" || h.destinationId === destinationFilter;
      const matchQ =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.destinationName.toLowerCase().includes(q);
      return matchDest && matchQ;
    });
  }, [hotels, query, destinationFilter]);

  const handleSave = (values: HotelFormValues, editingId: string | null) => {
    const destName =
      DESTINATION_OPTIONS.find((d) => d.id === values.destinationId)?.name ||
      "Unknown Destination";
    const images =
      values.images.length > 0 ? values.images : [HOTEL_FALLBACK_IMAGE];
    const rooms = values.rooms ?? [];

    const computedPrice =
      rooms.length > 0
        ? Math.min(
            ...rooms.map((r) => Math.max(0, Number(r.pricePerNightUsd) || 0)),
          )
        : Math.max(0, Number(values.pricePerNightUsd) || 0);

    const computedRooms =
      rooms.length > 0
        ? rooms.reduce((sum, r) => sum + Math.max(0, Number(r.count) || 0), 0)
        : Math.max(0, Number(values.availableRooms) || 0);

    if (editingId) {
      setHotels((prev) =>
        prev.map((h) =>
          h.id === editingId
            ? {
                ...h,
                name: values.name.trim(),
                destinationId: values.destinationId,
                destinationName: destName,
                type: values.type,
                starRating: Number(values.starRating) || 4,
                pricePerNightUsd: computedPrice,
                availableRooms: computedRooms,
                distanceLabel:
                  values.distanceLabel.trim() || "Near destination",
                amenities: values.amenities,
                rooms,
                status: values.status,
                images,
              }
            : h,
        ),
      );
    } else {
      const created: Hotel = {
        id: `HTL-${String(hotels.length + 1).padStart(2, "0")}`,
        name: values.name.trim(),
        destinationId: values.destinationId,
        destinationName: destName,
        type: values.type,
        starRating: Number(values.starRating) || 4,
        pricePerNightUsd: computedPrice,
        availableRooms: computedRooms,
        distanceLabel: values.distanceLabel.trim() || "Near destination",
        amenities: values.amenities,
        rooms,
        status: values.status,
        images,
      };
      setHotels((prev) => [created, ...prev]);
    }

    setFormOpen(false);
    setEditingHotel(null);
  };

  const handleToggleDisable = (id: string) => {
    setHotels((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, status: h.status === "Disabled" ? "Available" : "Disabled" }
          : h,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setHotels((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <div className="dest-page">
      <div className="dest-header">
        <div>
          <h3>Hotels Management</h3>
          <p>
            Manage hotel information, linked destinations, and room
            availability.
          </p>
        </div>
        <button
          type="button"
          className="dest-add-btn"
          onClick={() => {
            setEditingHotel(null);
            setFormOpen(true);
          }}
        >
          <FiPlus size={18} />
          <span>Add Hotel</span>
        </button>
      </div>

      <div className="dest-toolbar">
        <div className="dest-search">
          <FiSearch size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hotel or destination..."
          />
        </div>

        <select
          className="dest-select"
          value={destinationFilter}
          onChange={(e) => setDestinationFilter(e.target.value)}
        >
          <option value="ALL">All Destinations</option>
          {DESTINATION_OPTIONS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <div className="dest-grid">
        {filtered.map((hotel) => {
          const isDisabled = hotel.status === "Disabled";
          const extraCount = Math.max(0, hotel.images.length - 1);
          const rooms = hotel.rooms ?? [];

          return (
            <article
              key={hotel.id}
              className={`dest-card ${isDisabled ? "is-disabled" : ""}`}
            >
              <div className="dest-thumb">
                <img
                  src={hotel.images[0] || HOTEL_FALLBACK_IMAGE}
                  alt={hotel.name}
                  onError={handleImgError}
                />
                <span
                  className={`dest-status ${
                    hotel.status === "Available"
                      ? "published"
                      : hotel.status.toLowerCase()
                  }`}
                >
                  {hotel.status}
                </span>
                {extraCount > 0 && (
                  <span className="dest-photo-count">+{extraCount} photos</span>
                )}
              </div>

              <div className="dest-body">
                <div className="dest-meta">
                  <span>{hotel.type}</span>
                  <span className="hotel-price">
                    From ${hotel.pricePerNightUsd} / night
                  </span>
                </div>
                <h5>{hotel.name}</h5>
                <p className="dest-loc">
                  <FiMapPin size={14} /> {hotel.destinationName} •{" "}
                  {hotel.distanceLabel}
                </p>
                <div className="hotel-rating-rooms">
                  <span className="hotel-stars">
                    <FiStar size={14} /> {hotel.starRating}.0
                  </span>
                  <span>{hotel.availableRooms} rooms left</span>
                </div>
                <div className="hotel-tags">
                  {hotel.amenities.slice(0, 3).map((a) => (
                    <span key={a} className="hotel-tag">
                      {a}
                    </span>
                  ))}
                </div>
                {rooms.length > 0 && (
                  <div className="hotel-tags">
                    {rooms.slice(0, 2).map((r) => (
                      <span key={r.id} className="hotel-tag">
                        {r.name} (${r.pricePerNightUsd})
                      </span>
                    ))}
                    {rooms.length > 2 && (
                      <span className="hotel-tag">
                        +{rooms.length - 2} more rooms
                      </span>
                    )}
                  </div>
                )}
                <div className="dest-actions">
                  <button
                    type="button"
                    title="Update hotel"
                    onClick={() => {
                      setEditingHotel(hotel);
                      setFormOpen(true);
                    }}
                  >
                    <FiEdit2 size={15} />
                  </button>
                  <button
                    type="button"
                    className="warning"
                    title={isDisabled ? "Enable hotel" : "Disable hotel"}
                    onClick={() => handleToggleDisable(hotel.id)}
                  >
                    {isDisabled ? (
                      <FiCheckCircle size={15} />
                    ) : (
                      <FiSlash size={15} />
                    )}
                  </button>
                  <button
                    type="button"
                    className="danger"
                    title="Delete hotel"
                    onClick={() => handleDelete(hotel.id)}
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <HotelFormModal
        open={formOpen}
        hotel={editingHotel}
        onClose={() => {
          setFormOpen(false);
          setEditingHotel(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
}
