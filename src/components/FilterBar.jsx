"use client"

import { useState, useCallback } from "react"
import { getUniqueCategories } from "../utils/taskFilters"

const FilterBar = ({ tasks, onFilterChange }) => {
  const [status, setStatus] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const categories = getUniqueCategories(tasks)

  const handleStatusChange = useCallback(
    (newStatus) => {
      setStatus(newStatus)
      onFilterChange({ status: newStatus, searchTerm, selectedCategory })
    },
    [searchTerm, selectedCategory, onFilterChange],
  )

  const handleSearchChange = useCallback(
    (e) => {
      const value = e.target.value
      setSearchTerm(value)
      onFilterChange({ status, searchTerm: value, selectedCategory })
    },
    [status, selectedCategory, onFilterChange],
  )

  const handleCategoryChange = useCallback(
    (e) => {
      const value = e.target.value
      setSelectedCategory(value)
      onFilterChange({ status, searchTerm, selectedCategory: value })
    },
    [status, searchTerm, onFilterChange],
  )

  return (
    <div className="w-full bg-white rounded-lg shadow-md p-4 md:p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-900">Search Tasks</label>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search by title or description..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Search tasks"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-900">Category</label>
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-900">Status</label>
          <div className="flex gap-2">
            {["all", "active", "completed"].map((st) => (
              <button
                key={st}
                onClick={() => handleStatusChange(st)}
                className={`px-3 md:px-4 py-2 rounded-lg font-medium text-sm transition-colors flex-1 md:flex-none ${
                  status === st ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
                aria-pressed={status === st}
              >
                {st.charAt(0).toUpperCase() + st.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterBar
