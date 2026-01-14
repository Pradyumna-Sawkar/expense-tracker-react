import React from 'react';

const Filter = ({
  categoryFilter,
  setCategoryFilter,
  typeFilter,
  setTypeFilter
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
      <h2 className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">
        Filters
      </h2>

      <div className="flex gap-4">
        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option>All</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>

        {/* Type Filter */}
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option>All</option>
          <option>Expense</option>
          <option>Income</option>
        </select>
      </div>
    </div>
  );
};

export default Filter;
