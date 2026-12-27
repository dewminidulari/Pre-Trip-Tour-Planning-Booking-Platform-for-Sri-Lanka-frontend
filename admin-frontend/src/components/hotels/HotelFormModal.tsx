import {
  useEffect,
  useState,
  type FormEvent,
  type SyntheticEvent,
} from "react";
import { FiX } from "react-icons/fi";
import HotelRoomsEditor from "./HotelRoomsEditor";
import {
  AMENITY_OPTIONS,
  DESTINATION_OPTIONS,
  HOTEL_FALLBACK_IMAGE,
  type Hotel,
  type HotelFormValues,
  type HotelRoom,
  type HotelType,
} from "../../types/hotel";

interface Props {
  open: boolean;
  hotel: Hotel | null;
  onClose: () => void;
  onSave: (values: HotelFormValues, editingId: string | null) => void;
}

const emptyForm: HotelFormValues = {
  name: "",
  destinationId: DESTINATION_OPTIONS[0]?.id || "",
  type: "Hotel",
  starRating: "4",
  pricePerNightUsd: "80",
  availableRooms: "5",
  distanceLabel: "",
  amenities: ["Free Wi-Fi"],
  rooms: [],
  status: "Draft",
  imageInput: "",
  images: [],
};

function handleImgError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = HOTEL_FALLBACK_IMAGE;
}

export default function HotelFormModal({
  open,
  hotel,
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState<HotelFormValues>(emptyForm);

  useEffect(() => {
    if (!open) return;
    if (hotel) {
      setForm({
        name: hotel.name,
        destinationId: hotel.destinationId,
        type: hotel.type,
        starRating: String(hotel.starRating),
        pricePerNightUsd: String(hotel.pricePerNightUsd),
        availableRooms: String(hotel.availableRooms),
        distanceLabel: hotel.distanceLabel,
        amenities: hotel.amenities ?? [],
        rooms: hotel.rooms ?? [],
        status: hotel.status === "Disabled" ? "Draft" : hotel.status,
        imageInput: "",
        images: (hotel.images ?? []).slice(0, 3),
      });
    } else {
      setForm(emptyForm);
    }
  }, [open, hotel]);

  if (!open) return null;

  const toggleAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleRoomsChange = (rooms: HotelRoom[]) => {
    setForm((prev) => {
      if (rooms.length === 0) {
        return { ...prev, rooms };
      }
      const startingPrice = Math.min(
        ...rooms.map((r) => Math.max(0, Number(r.pricePerNightUsd) || 0)),
      );
      const totalRooms = rooms.reduce(
        (sum, r) => sum + Math.max(0, Number(r.count) || 0),
        0,
      );
      return {
        ...prev,
        rooms,
        pricePerNightUsd: String(startingPrice),
        availableRooms: String(totalRooms),
      };
    });
  };

  const handleAddImage = () => {
    const url = form.imageInput.trim();
    if (!url || form.images.length >= 3) return;
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, url],
      imageInput: "",
    }));
  };

  const handleRemoveImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.destinationId) return;

    const finalImages = [...form.images];
    if (form.imageInput.trim() && finalImages.length < 3) {
      finalImages.push(form.imageInput.trim());
    }

    onSave(
      { ...form, imageInput: "", images: finalImages },
      hotel ? hotel.id : null,
    );
  };

  return (
    <div className="dest-modal-backdrop" onClick={onClose}>
      <div className="dest-modal" onClick={(e) => e.stopPropagation()}>
        <div className="dest-modal-header">
          <h4>{hotel ? "Update Hotel" : "Add New Hotel"}</h4>
          <button type="button" className="dest-close-btn" onClick={onClose}>
            <FiX size={20} />
          </button>
        </div>

        <form className="dest-form" onSubmit={handleSubmit}>
          <div className="dest-form-grid">
            <label>
              Hotel Name *
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., 98 Acres Resort"
              />
            </label>

            <label>
              Destination *
              <select
                required
                value={form.destinationId}
                onChange={(e) =>
                  setForm({ ...form, destinationId: e.target.value })
                }
              >
                {DESTINATION_OPTIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Property Type
              <select
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value as HotelType })
                }
              >
                <option value="Hotel">Hotel</option>
                <option value="Resort">Resort</option>
                <option value="Villa">Villa</option>
                <option value="Boutique">Boutique</option>
                <option value="Homestay">Homestay</option>
              </select>
            </label>

            <label>
              Star Rating
              <select
                value={form.starRating}
                onChange={(e) =>
                  setForm({ ...form, starRating: e.target.value })
                }
              >
                {[5, 4, 3, 2, 1].map((s) => (
                  <option key={s} value={s}>
                    {s} Star{s > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Price / Night (USD)
              <input
                type="number"
                min="0"
                step="1"
                value={form.pricePerNightUsd}
                onChange={(e) =>
                  setForm({ ...form, pricePerNightUsd: e.target.value })
                }
              />
            </label>

            <label>
              Available Rooms
              <input
                type="number"
                min="0"
                value={form.availableRooms}
                onChange={(e) =>
                  setForm({ ...form, availableRooms: e.target.value })
                }
              />
            </label>

            <label>
              Distance from Destination
              <input
                value={form.distanceLabel}
                onChange={(e) =>
                  setForm({ ...form, distanceLabel: e.target.value })
                }
                placeholder="e.g., 1.8 km away"
              />
            </label>

            <label>
              Status
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as HotelFormValues["status"],
                  })
                }
              >
                <option value="Draft">Draft</option>
                <option value="Available">Available</option>
              </select>
            </label>
          </div>

          <div className="hotel-amenities-field">
            <label>Amenities</label>
            <div className="hotel-amenity-chips">
              {AMENITY_OPTIONS.map((a) => {
                const active = form.amenities.includes(a);
                return (
                  <button
                    key={a}
                    type="button"
                    className={`hotel-chip-btn ${active ? "active" : ""}`}
                    onClick={() => toggleAmenity(a)}
                  >
                    {a}
                  </button>
                );
              })}
            </div>
          </div>

          <HotelRoomsEditor rooms={form.rooms} onChange={handleRoomsChange} />

          <div className="dest-images-field">
            <label>Images ({form.images.length}/3)</label>
            <div className="dest-image-input-row">
              <input
                value={form.imageInput}
                onChange={(e) =>
                  setForm({ ...form, imageInput: e.target.value })
                }
                placeholder="/images/hotel-1.jpg or https://..."
                disabled={form.images.length >= 3}
              />
              <button
                type="button"
                className="btn-add-img"
                onClick={handleAddImage}
                disabled={form.images.length >= 3 || !form.imageInput.trim()}
              >
                Add
              </button>
            </div>

            {form.images.length > 0 && (
              <div className="dest-image-previews">
                {form.images.map((url, idx) => (
                  <div key={`${url}-${idx}`} className="dest-preview-item">
                    <img
                      src={url}
                      alt={`Preview ${idx + 1}`}
                      onError={handleImgError}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      title="Remove image"
                    >
                      <FiX size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="dest-modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="dest-add-btn">
              {hotel ? "Update Hotel" : "Save Hotel"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
