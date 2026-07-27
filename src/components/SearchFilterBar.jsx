export default function SearchFilterBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  onAddClick,
}) {
  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="input"
      />

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="input"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <button className="btn btn-primary" onClick={onAddClick}>
        + Add Product
      </button>
    </div>
  );
}
