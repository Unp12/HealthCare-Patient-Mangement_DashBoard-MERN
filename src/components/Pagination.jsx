// client/src/components/Pagination.jsx
import React from "react";

const Pagination = ({ page, totalPages, totalItems, limit, onPageChange }) => {
  if (!totalItems) {
    return null;
  }

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, totalItems);

  return (
    <div className="pagination-bar">
      <div className="pagination-info">
        Showing {start}–{end} of {totalItems} patients
      </div>
      <div className="pagination-controls">
        <button
          className="button button-secondary"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Prev
        </button>
        <span className="page-indicator">
          Page {page} of {totalPages || 1}
        </span>
        <button
          className="button button-secondary"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
