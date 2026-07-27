function stockBadge(qty) {
  if (qty === 0) return <span className="badge badge-danger">Out of stock</span>;
  if (qty < 20) return <span className="badge badge-warning">{qty} (low)</span>;
  return qty;
}

export default function ProductTable({ products, sort, order, onSort, onEdit, onDelete, onView }) {
  const columns = [
    { key: "id", label: "#" },
    { key: "name", label: "Name" },
    { key: "category", label: "Category" },
    { key: "price", label: "Price" },
    { key: "quantity", label: "Quantity" },
    { key: "date_added", label: "Date Added" },
  ];

  return (
    <table className="table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key} onClick={() => onSort(col.key)} className="sortable">
              {col.label}
              {sort === col.key && <span> {order === "asc" ? "▲" : "▼"}</span>}
            </th>
          ))}
          <th className="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 && (
          <tr>
            <td colSpan={7} className="empty-row">
              No products found. Try adjusting your search or filter.
            </td>
          </tr>
        )}
        {products.map((p) => (
          <tr key={p.id}>
            <td className="muted">{p.id}</td>
            <td className="strong">{p.name}</td>
            <td>
              <span className="badge badge-category">{p.category}</span>
            </td>
            <td>${p.price.toFixed(2)}</td>
            <td>{stockBadge(p.quantity)}</td>
            <td className="muted small">{p.date_added}</td>
            <td className="text-end actions">
              <button className="btn-icon" onClick={() => onView(p)} title="View">
                👁
              </button>
              <button className="btn-icon" onClick={() => onEdit(p)} title="Edit">
                ✏️
              </button>
              <button className="btn-icon" onClick={() => onDelete(p)} title="Delete">
                🗑️
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
