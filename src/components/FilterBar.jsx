import React from 'react';

const FilterBar = ({ filter, setFilter }) => {
  const tabs = [
    { name: 'all', label: 'All' },
    { name: 'active', label: 'Active' },
    { name: 'completed', label: 'Completed' },
  ];

  return (
    <div className="filter-bar flex justify-center space-x-4 bg-gray-100 dark:bg-gray-800 p-2 rounded-md shadow-md">
      {tabs.map((tab) => (
        <button
          key={tab.name}
          onClick={() => setFilter(tab.name)}
          className={`px-4 py-2 rounded-md font-medium transition ${
            filter === tab.name
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
