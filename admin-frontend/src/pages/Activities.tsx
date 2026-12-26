import { useMemo, useState, type SyntheticEvent } from "react";
import {
  FiPlus,
  FiSearch,
  FiMapPin,
  FiClock,
  FiEdit2,
  FiTrash2,
  FiSlash,
  FiCheckCircle,
} from "react-icons/fi";
import ActivityFormModal from "../components/activities/ActivityFormModal";
import {
  ACTIVITY_DESTINATION_OPTIONS,
  ACTIVITY_FALLBACK_IMAGE,
  type Activity,
  type ActivityFormValues,
} from "../types/activity";
import "../css/Destinations.css";
import "../css/Activities.css";

const initialActivities: Activity[] = [
  {
    id: "ACT-01",
    name: "Beginner Surf Lesson",
    destinationId: "DST-04",
    destinationName: "Mirissa Beach",
    category: "Water Sports",
    priceUsd: 30,
    duration: "2 hours",
    difficulty: "Easy",
    description: "Board, rash guard, and local surf instructor included.",
    status: "Available",
    images: ["/images/surfing.jpg", "/images/surfing-2.jpg"],
  },
  {
    id: "ACT-02",
    name: "Lagoon Kayaking Tour",
    destinationId: "DST-03",
    destinationName: "Galle Dutch Fort",
    category: "Water Sports",
    priceUsd: 22,
    duration: "1.5 hours",
    difficulty: "Easy",
    description: "Guided sunrise kayak paddle through calm coastal mangroves.",
    status: "Available",
    images: ["/images/kayaking.jpg"],
  },
  {
    id: "ACT-03",
    name: "Flying Ravana Zip Line",
    destinationId: "DST-02",
    destinationName: "Ella & Nine Arches",
    category: "Adventure",
    priceUsd: 28,
    duration: "45 mins",
    difficulty: "Moderate",
    description: "Two-wire mega zip line overlooking Ella tea estates.",
    status: "Available",
    images: ["/images/zipline.jpg"],
  },
];

function handleImgError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = ACTIVITY_FALLBACK_IMAGE;
}

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [query, setQuery] = useState("");
  const [destinationFilter, setDestinationFilter] = useState("ALL");
  const [formOpen, setFormOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activities.filter((a) => {
      const matchDest =
        destinationFilter === "ALL" || a.destinationId === destinationFilter;
      const matchQ =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.destinationName.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchDest && matchQ;
    });
  }, [activities, query, destinationFilter]);

  const handleSave = (values: ActivityFormValues, editingId: string | null) => {
    const destName =
      ACTIVITY_DESTINATION_OPTIONS.find((d) => d.id === values.destinationId)
        ?.name || "Unknown Destination";
    const images =
      values.images.length > 0 ? values.images : [ACTIVITY_FALLBACK_IMAGE];

    if (editingId) {
      setActivities((prev) =>
        prev.map((a) =>
          a.id === editingId
            ? {
                ...a,
                name: values.name.trim(),
                destinationId: values.destinationId,
                destinationName: destName,
                category: values.category,
                priceUsd: Math.max(0, Number(values.priceUsd) || 0),
                duration: values.duration.trim() || "Flexible",
                difficulty: values.difficulty,
                description: values.description.trim(),
                status: values.status,
                images,
              }
            : a,
        ),
      );
    } else {
      const created: Activity = {
        id: `ACT-${String(activities.length + 1).padStart(2, "0")}`,
        name: values.name.trim(),
        destinationId: values.destinationId,
        destinationName: destName,
        category: values.category,
        priceUsd: Math.max(0, Number(values.priceUsd) || 0),
        duration: values.duration.trim() || "Flexible",
        difficulty: values.difficulty,
        description: values.description.trim(),
        status: values.status,
        images,
      };
      setActivities((prev) => [created, ...prev]);
    }

    setFormOpen(false);
    setEditingActivity(null);
  };

  const handleToggleDisable = (id: string) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "Disabled" ? "Available" : "Disabled" }
          : a,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setActivities((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="dest-page">
      <div className="dest-header">
        <div>
          <h3>Activities Management</h3>
          <p>
            Manage tourist activities, pricing, and images linked to
            destinations.
          </p>
        </div>
        <button
          type="button"
          className="dest-add-btn"
          onClick={() => {
            setEditingActivity(null);
            setFormOpen(true);
          }}
        >
          <FiPlus size={18} />
          <span>Add Activity</span>
        </button>
      </div>

      <div className="dest-toolbar">
        <div className="dest-search">
          <FiSearch size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search activity, category, or destination..."
          />
        </div>

        <select
          className="dest-select"
          value={destinationFilter}
          onChange={(e) => setDestinationFilter(e.target.value)}
        >
          <option value="ALL">All Destinations</option>
          {ACTIVITY_DESTINATION_OPTIONS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <div className="dest-grid">
        {filtered.map((act) => {
          const isDisabled = act.status === "Disabled";
          const extraCount = Math.max(0, act.images.length - 1);

          return (
            <article
              key={act.id}
              className={`dest-card ${isDisabled ? "is-disabled" : ""}`}
            >
              <div className="dest-thumb">
                <img
                  src={act.images[0] || ACTIVITY_FALLBACK_IMAGE}
                  alt={act.name}
                  onError={handleImgError}
                />
                <span
                  className={`dest-status ${
                    act.status === "Available"
                      ? "published"
                      : act.status.toLowerCase()
                  }`}
                >
                  {act.status}
                </span>
                {extraCount > 0 && (
                  <span className="dest-photo-count">+{extraCount} photos</span>
                )}
              </div>

              <div className="dest-body">
                <div className="dest-meta">
                  <span>{act.category}</span>
                  <span className="act-price">
                    {act.priceUsd === 0 ? "Free" : `$${act.priceUsd} / person`}
                  </span>
                </div>
                <h5>{act.name}</h5>
                <p className="dest-loc">
                  <FiMapPin size={14} /> {act.destinationName}
                </p>
                <div className="act-info-row">
                  <span className="act-duration">
                    <FiClock size={13} /> {act.duration}
                  </span>
                  <span
                    className={`act-difficulty ${act.difficulty.toLowerCase()}`}
                  >
                    {act.difficulty}
                  </span>
                </div>
                {act.description && (
                  <p className="act-desc">{act.description}</p>
                )}
                <div className="dest-actions">
                  <button
                    type="button"
                    title="Update activity"
                    onClick={() => {
                      setEditingActivity(act);
                      setFormOpen(true);
                    }}
                  >
                    <FiEdit2 size={15} />
                  </button>
                  <button
                    type="button"
                    className="warning"
                    title={isDisabled ? "Enable activity" : "Disable activity"}
                    onClick={() => handleToggleDisable(act.id)}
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
                    title="Delete activity"
                    onClick={() => handleDelete(act.id)}
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <ActivityFormModal
        open={formOpen}
        activity={editingActivity}
        onClose={() => {
          setFormOpen(false);
          setEditingActivity(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
}
