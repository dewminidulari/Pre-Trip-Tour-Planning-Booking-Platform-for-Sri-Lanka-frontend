import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { ROOM_FACILITY_OPTIONS, type HotelRoom } from "../../types/hotel";

interface Props {
  rooms: HotelRoom[];
  onChange: (rooms: HotelRoom[]) => void;
}

const emptyRoom = {
  name: "",
  maxGuests: "2",
  bedType: "1 King Bed",
  pricePerNightUsd: "110",
  count: "3",
  facilities: ["AC", "Private Balcony"] as string[],
};

export default function HotelRoomsEditor({ rooms, onChange }: Props) {
  const [draft, setDraft] = useState(emptyRoom);

  const toggleFacility = (facility: string) => {
    setDraft((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter((f) => f !== facility)
        : [...prev.facilities, facility],
    }));
  };

  const handleAddRoom = () => {
    if (!draft.name.trim()) return;
    const nextRoom: HotelRoom = {
      id: `RM-${Date.now()}-${rooms.length + 1}`,
      name: draft.name.trim(),
      maxGuests: Math.max(1, Number(draft.maxGuests) || 1),
      bedType: draft.bedType.trim() || "1 King Bed",
      pricePerNightUsd: Math.max(0, Number(draft.pricePerNightUsd) || 0),
      count: Math.max(1, Number(draft.count) || 1),
      facilities: draft.facilities,
    };
    onChange([...rooms, nextRoom]);
    setDraft(emptyRoom);
  };

  const handleRemoveRoom = (id: string) => {
    onChange(rooms.filter((r) => r.id !== id));
  };

  return (
    <div className="hotel-rooms-box">
      <div className="hotel-rooms-header">
        <span className="hotel-rooms-title">
          Room Types & Facilities ({rooms.length})
        </span>
      </div>

      {rooms.length > 0 && (
        <div className="hotel-room-list">
          {rooms.map((room) => (
            <div key={room.id} className="hotel-room-item">
              <div className="hotel-room-item-body">
                <strong>{room.name}</strong>
                <div className="hotel-room-meta">
                  {room.bedType} • Max {room.maxGuests} guests • {room.count}{" "}
                  rooms • <b>${room.pricePerNightUsd}/night</b>
                </div>
                {room.facilities.length > 0 && (
                  <div className="hotel-tags">
                    {room.facilities.map((f) => (
                      <span key={f} className="hotel-tag">
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="button"
                className="hotel-room-remove"
                onClick={() => handleRemoveRoom(room.id)}
                title="Remove room type"
              >
                <FiTrash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="hotel-room-draft">
        <div className="hotel-room-grid">
          <label className="hotel-room-field">
            <span>Room Name</span>
            <input
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="e.g., Deluxe Ocean View"
            />
          </label>

          <label className="hotel-room-field">
            <span>Bed Setup</span>
            <input
              value={draft.bedType}
              onChange={(e) => setDraft({ ...draft, bedType: e.target.value })}
              placeholder="e.g., 1 King Bed"
            />
          </label>

          <label className="hotel-room-field">
            <span>Max Guests</span>
            <input
              type="number"
              min="1"
              value={draft.maxGuests}
              onChange={(e) =>
                setDraft({ ...draft, maxGuests: e.target.value })
              }
            />
          </label>

          <label className="hotel-room-field">
            <span>Price / Night (USD)</span>
            <input
              type="number"
              min="0"
              value={draft.pricePerNightUsd}
              onChange={(e) =>
                setDraft({ ...draft, pricePerNightUsd: e.target.value })
              }
            />
          </label>

          <label className="hotel-room-field hotel-room-field-span">
            <span>Rooms Count</span>
            <input
              type="number"
              min="1"
              value={draft.count}
              onChange={(e) => setDraft({ ...draft, count: e.target.value })}
            />
          </label>
        </div>

        <div className="hotel-room-facilities-block">
          <span className="hotel-room-subtitle">Room Facilities</span>
          <div className="hotel-amenity-chips">
            {ROOM_FACILITY_OPTIONS.map((f) => {
              const active = draft.facilities.includes(f);
              return (
                <button
                  key={f}
                  type="button"
                  className={`hotel-chip-btn ${active ? "active" : ""}`}
                  onClick={() => toggleFacility(f)}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="hotel-add-room-btn"
          onClick={handleAddRoom}
          disabled={!draft.name.trim()}
        >
          <FiPlus size={15} />
          <span>Add Room Type</span>
        </button>
      </div>
    </div>
  );
}
