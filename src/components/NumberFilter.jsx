import React, { useState } from "react";
import "./NumberFilter.css";

const NumberFilter = () => {
  const numbers = [12, 23, 45, 56, 89, 90, 22, 44, 67, 100];

  const [search, setSearch] = useState("");

  // Filter logic:
  // 1. Only even numbers
  // 2. Must match search text
  const filteredNumbers = numbers.filter((num) => {
    return num % 2 === 0 && num.toString().includes(search);
  });

  return (
    <div className="number-filter-container">
      <h2>Even Number Search Filter</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {/* Render filtered list */}
      <ul className="number-list">
        {filteredNumbers.length > 0 ? (
          filteredNumbers.map((num) => (
            <li key={num} className="even-item">
              {num}
            </li>
          ))
        ) : (
          <p className="no-result">No matching even numbers found</p>
        )}
      </ul>
    </div>
  );
};

export default NumberFilter;
