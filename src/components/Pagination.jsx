export default function Pagination({ page, pages, total, hasPrev, hasNext, onPageChange }) {
  if (pages <= 1) return null;

  const pageNumbers = [];
  for (let i = 1; i <= pages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="pagination">
      <button className="btn btn-outline" disabled={!hasPrev} onClick={() => onPageChange(page - 1)}>
        ‹ Prev
      </button>

      {pageNumbers.map((n) => (
        <button
          key={n}
          className={`btn btn-outline page-btn ${n === page ? "active" : ""}`}
          onClick={() => onPageChange(n)}
        >
          {n}
        </button>
      ))}

      <button className="btn btn-outline" disabled={!hasNext} onClick={() => onPageChange(page + 1)}>
        Next ›
      </button>

      <span className="muted small pagination-info">
        Page {page} of {pages} &middot; {total} total
      </span>
    </div>
  );
}
