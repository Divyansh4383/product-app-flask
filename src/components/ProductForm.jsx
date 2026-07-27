import { useState } from "react";

const empty = { name: "", category: "", price: "", quantity: "" };

export default function ProductForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState(
    product
      ? {
          name: product.name,
          category: product.category,
          price: product.price,
          quantity: product.quantity,
        }
      : empty
  );
  const [error, setError] = useState("");

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await onSave(form);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{product ? "Edit Product" : "Add Product"}</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label className="label">Name</label>
          <input
            className="input full"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            required
          />

          <label className="label">Category</label>
          <input
            className="input full"
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
            required
          />

          <div className="form-row">
            <div>
              <label className="label">Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                className="input full"
                value={form.price}
                onChange={(e) => handleChange("price", e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label">Quantity</label>
              <input
                type="number"
                min="0"
                className="input full"
                value={form.quantity}
                onChange={(e) => handleChange("quantity", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="submit" className="btn btn-primary">
              Save
            </button>
            <button type="button" className="btn btn-outline" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
