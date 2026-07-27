export default function ProductView({ product, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{product.name}</h3>
        <span className="badge badge-category">{product.category}</span>

        <table className="detail-table">
          <tbody>
            <tr>
              <th>Price</th>
              <td>${product.price.toFixed(2)}</td>
            </tr>
            <tr>
              <th>Quantity</th>
              <td>{product.quantity}</td>
            </tr>
            <tr>
              <th>Date added</th>
              <td>{product.date_added}</td>
            </tr>
            <tr>
              <th>Product ID</th>
              <td>#{product.id}</td>
            </tr>
          </tbody>
        </table>

        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
