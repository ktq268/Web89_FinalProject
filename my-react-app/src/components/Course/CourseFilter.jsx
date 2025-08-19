import { useState } from "react";

export default function CourseFilter({ onSearch, onCategoryChange }) {
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleSearch = (e) => {
    setKeyword(e.target.value);
    onSearch(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    onCategoryChange(e.target.value);
  };

  return (
    <div className="bg-white shadow p-4 rounded-lg w-full">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Search Courses</h2>

      {/* Dòng chứa cả input và select nằm ngang hàng */}
      <div className="flex flex-col gap-4 md:flex-row">
        {/* Search input */}
        <input
          type="text"
          placeholder="Search..."
          value={keyword}
          onChange={handleSearch}
          className="w-full md:w-1/2 px-4 py-2 border rounded"
        />

        {/* Category select */}
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="w-full md:w-1/2 px-4 py-2 border rounded"
        >
          <option value="">All </option>
          <option value="design">Design</option>
          <option value="development">Development</option>
          <option value="marketing">Marketing</option>
        </select>
      </div>
    </div>
  );
}
