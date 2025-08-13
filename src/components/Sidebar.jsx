import React from 'react';

const Sidebar = ({ filters, setFilter }) => {
  return (
    <aside className="sidebar">
      <h3>Filters</h3>
      <ul className="filter-list">
        {filters.map((filter) => (
          <li key={filter.name}>
            <button
              onClick={() => setFilter(filter.name)}
              className={`filter-button ${filter.active ? 'active' : ''}`}
            >
              {filter.label}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
