import { useMemo, useState, type FormEvent, type SyntheticEvent } from "react";
import {
  FiPlus,
  FiSearch,
  FiMapPin,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiX,
} from "react-icons/fi";
import "../css/Destinations.css";

interface Destination {
  id: string;
  name: string;
  district: string;
  category: "Heritage" | "Beach" | "Hill Country" | "Wildlife";
  bestSeason: string;
  entryFeeUsd: number;
  status: "Published" | "Draft";
  featured: boolean;
  images: string[];
}

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='360' viewBox='0 0 600 360'%3E%3Crect width='600' height='360' fill='%23ecfccb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2314532d' font-family='sans-serif' font-size='22' font-weight='600'%3ECeylon Compass Destination%3C/text%3E%3C/svg%3E";

const initialDestinations: Destination[] = [
  {
    id: "DST-01",
    name: "Sigiriya Lion Rock",
    district: "Matale",
    category: "Heritage",
    bestSeason: "Jan - Apr",
    entryFeeUsd: 35,
    status: "Published",
    featured: true,
    images: ["/images/sigiriya.jpg", "/images/sigiriya-2.jpg"],
  },
  {
    id: "DST-02",
    name: "Ella & Nine Arches",
    district: "Badulla",
    category: "Hill Country",
    bestSeason: "Dec - Mar",
    entryFeeUsd: 0,
    status: "Published",
    featured: true,
    images: ["/images/ella.jpg"],
  },
];

const emptyForm = {
  name: "",
  district: "",
  category: "Heritage" as Destination["category"],
  bestSeason: "",
  entryFeeUsd: "0",
  status: "Draft" as Destination["status"],
  featured: false,
  imageInput: "",
  images: [] as string[],
};

function handleImgError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = FALLBACK_IMAGE;
}

export function Destinations() {
  const [items, setItems] = useState<Destination[]>(initialDestinations);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("ALL");

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    return items.filter((d) => {
      const matchCat = category === "ALL" || d.category === category;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.district.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [items, query, category]);

  const handleOpenAdd = () => {
    setForm(emptyForm);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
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
    if (!form.name.trim() || !form.district.trim()) return;

    const finalImages = [...form.images];
    if (form.imageInput.trim() && finalImages.length < 3) {
      finalImages.push(form.imageInput.trim());
    }

    const newDestination: Destination = {
      id: `DST-${String(items.length + 1).padStart(2, "0")}`,
      name: form.name.trim(),
      district: form.district.trim(),
      category: form.category,
      bestSeason: form.bestSeason.trim() || "Year-round",
      entryFeeUsd: Math.max(0, Number(form.entryFeeUsd) || 0),
      status: form.status,
      featured: form.featured,
      images: finalImages.length > 0 ? finalImages : [FALLBACK_IMAGE],
    };

    setItems((prev) => [newDestination, ...prev]);
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="dest-page">
      <div className="dest-header">
        <div>
          <h3>Destinations Management</h3>
          <p>Create and curate Sri Lankan destinations shown to travelers.</p>
        </div>
        <button type="button" className="dest-add-btn" onClick={handleOpenAdd}>
          <FiPlus size={18} />
          <span>Add Destination</span>
        </button>
      </div>

      <div className="dest-toolbar">
        <div className="dest-search">
          <FiSearch size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination or district..."
          />
        </div>

        <select
          className="dest-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="ALL">All Categories</option>
          <option value="Heritage">Heritage</option>
          <option value="Beach">Beach</option>
          <option value="Hill Country">Hill Country</option>
          <option value="Wildlife">Wildlife</option>
        </select>
      </div>

      <div className="dest-grid">
        {filtered.map((dest) => {
          const coverSrc = dest.images?.[0] || FALLBACK_IMAGE;
          const extraCount = Math.max(0, (dest.images?.length || 0) - 1);

          return (
            <article key={dest.id} className="dest-card">
              <div className="dest-thumb">
                <img src={coverSrc} alt={dest.name} onError={handleImgError} />
                <span className={`dest-status ${dest.status.toLowerCase()}`}>
                  {dest.status}
                </span>
                {extraCount > 0 && (
                  <span className="dest-photo-count">+{extraCount} photos</span>
                )}
              </div>
              <div className="dest-body">
                <div className="dest-meta">
                  <span>{dest.category}</span>
                  <span>
                    {dest.entryFeeUsd === 0 ? "Free" : `$${dest.entryFeeUsd}`}
                  </span>
                </div>
                <h5>{dest.name}</h5>
                <p className="dest-loc">
                  <FiMapPin size={14} /> {dest.district} • Best:{" "}
                  {dest.bestSeason}
                </p>
                <div className="dest-actions">
                  <button type="button" title="Preview traveler view">
                    <FiEye size={15} />
                  </button>
                  <button type="button" title="Edit">
                    <FiEdit2 size={15} />
                  </button>
                  <button
                    type="button"
                    className="danger"
                    title="Delete"
                    onClick={() => handleDelete(dest.id)}
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {showModal && (
        <div className="dest-modal-backdrop" onClick={handleCloseModal}>
          <div className="dest-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dest-modal-header">
              <h4>Add New Destination</h4>
              <button
                type="button"
                className="dest-close-btn"
                onClick={handleCloseModal}
              >
                <FiX size={20} />
              </button>
            </div>

            <form className="dest-form" onSubmit={handleSubmit}>
              <div className="dest-form-grid">
                <label>
                  Destination Name *
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Galle Dutch Fort"
                  />
                </label>

                <label>
                  District *
                  <input
                    required
                    value={form.district}
                    onChange={(e) =>
                      setForm({ ...form, district: e.target.value })
                    }
                    placeholder="e.g., Galle"
                  />
                </label>

                <label>
                  Category
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as Destination["category"],
                      })
                    }
                  >
                    <option value="Heritage">Heritage</option>
                    <option value="Beach">Beach</option>
                    <option value="Hill Country">Hill Country</option>
                    <option value="Wildlife">Wildlife</option>
                  </select>
                </label>

                <label>
                  Best Season
                  <input
                    value={form.bestSeason}
                    onChange={(e) =>
                      setForm({ ...form, bestSeason: e.target.value })
                    }
                    placeholder="e.g., Dec - Apr"
                  />
                </label>

                <label>
                  Entry Fee (USD)
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={form.entryFeeUsd}
                    onChange={(e) =>
                      setForm({ ...form, entryFeeUsd: e.target.value })
                    }
                  />
                </label>

                <label>
                  Status
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as Destination["status"],
                      })
                    }
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </label>
              </div>

              <div className="dest-images-field">
                <label>Images ({form.images.length}/3)</label>
                <div className="dest-image-input-row">
                  <input
                    value={form.imageInput}
                    onChange={(e) =>
                      setForm({ ...form, imageInput: e.target.value })
                    }
                    placeholder="/images/galle-1.jpg or https://..."
                    disabled={form.images.length >= 3}
                  />
                  <button
                    type="button"
                    className="btn-add-img"
                    onClick={handleAddImage}
                    disabled={
                      form.images.length >= 3 || !form.imageInput.trim()
                    }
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

              <label className="dest-checkbox">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                <span>Feature on traveler home page</span>
              </label>

              <div className="dest-modal-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
                <button type="submit" className="dest-add-btn">
                  Save Destination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Destinations;
