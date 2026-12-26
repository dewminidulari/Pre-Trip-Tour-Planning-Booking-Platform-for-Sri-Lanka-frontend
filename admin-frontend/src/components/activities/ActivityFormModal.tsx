import {
  useEffect,
  useState,
  type FormEvent,
  type SyntheticEvent,
} from "react";
import { FiX } from "react-icons/fi";
import {
  ACTIVITY_CATEGORIES,
  ACTIVITY_DESTINATION_OPTIONS,
  ACTIVITY_FALLBACK_IMAGE,
  type Activity,
  type ActivityCategory,
  type ActivityDifficulty,
  type ActivityFormValues,
} from "../../types/activity";

interface Props {
  open: boolean;
  activity: Activity | null;
  onClose: () => void;
  onSave: (values: ActivityFormValues, editingId: string | null) => void;
}

const emptyForm: ActivityFormValues = {
  name: "",
  destinationId: ACTIVITY_DESTINATION_OPTIONS[0]?.id || "",
  category: "Water Sports",
  priceUsd: "25",
  duration: "2 hours",
  difficulty: "Easy",
  description: "",
  status: "Draft",
  imageInput: "",
  images: [],
};

function handleImgError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = ACTIVITY_FALLBACK_IMAGE;
}

export default function ActivityFormModal({
  open,
  activity,
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState<ActivityFormValues>(emptyForm);

  useEffect(() => {
    if (!open) return;
    if (activity) {
      setForm({
        name: activity.name,
        destinationId: activity.destinationId,
        category: activity.category,
        priceUsd: String(activity.priceUsd),
        duration: activity.duration,
        difficulty: activity.difficulty,
        description: activity.description,
        status: activity.status === "Disabled" ? "Draft" : activity.status,
        imageInput: "",
        images: activity.images.slice(0, 3),
      });
    } else {
      setForm(emptyForm);
    }
  }, [open, activity]);

  if (!open) return null;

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
      activity ? activity.id : null,
    );
  };

  return (
    <div className="dest-modal-backdrop" onClick={onClose}>
      <div className="dest-modal" onClick={(e) => e.stopPropagation()}>
        <div className="dest-modal-header">
          <h4>{activity ? "Update Activity" : "Add New Activity"}</h4>
          <button type="button" className="dest-close-btn" onClick={onClose}>
            <FiX size={20} />
          </button>
        </div>

        <form className="dest-form" onSubmit={handleSubmit}>
          <div className="dest-form-grid">
            <label>
              Activity Name *
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Sunset Kayaking"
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
                {ACTIVITY_DESTINATION_OPTIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Category
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as ActivityCategory,
                  })
                }
              >
                {ACTIVITY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Price / Person (USD)
              <input
                type="number"
                min="0"
                step="1"
                value={form.priceUsd}
                onChange={(e) => setForm({ ...form, priceUsd: e.target.value })}
              />
            </label>

            <label>
              Duration
              <input
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="e.g., 2 hours"
              />
            </label>

            <label>
              Difficulty
              <select
                value={form.difficulty}
                onChange={(e) =>
                  setForm({
                    ...form,
                    difficulty: e.target.value as ActivityDifficulty,
                  })
                }
              >
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Hard">Hard</option>
              </select>
            </label>

            <label>
              Status
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as ActivityFormValues["status"],
                  })
                }
              >
                <option value="Draft">Draft</option>
                <option value="Available">Available</option>
              </select>
            </label>
          </div>

          <label>
            Short Description
            <textarea
              className="act-textarea"
              rows={2}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="What travelers will experience (e.g., board & instructor included)"
            />
          </label>

          <div className="dest-images-field">
            <label>Images ({form.images.length}/3)</label>
            <div className="dest-image-input-row">
              <input
                value={form.imageInput}
                onChange={(e) =>
                  setForm({ ...form, imageInput: e.target.value })
                }
                placeholder="/images/surfing-1.jpg or https://..."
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
              {activity ? "Update Activity" : "Save Activity"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
