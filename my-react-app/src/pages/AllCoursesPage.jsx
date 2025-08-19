import { useState } from "react";
import CourseList from "../components/Course/CourseList.jsx";
import CourseFilter from "../components/Course/CourseFilter.jsx";

const AllCoursesPage = () => {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-10">
      {/* Header + Filter nằm ngang hàng */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 gap-4">
        <h2 className="text-3xl font-bold">All Courses</h2>
        <div className="w-full md:w-[300px]">
          <CourseFilter
            onSearch={setSearchKeyword}
            onCategoryChange={setSelectedCategory}
          />
        </div>
      </div>

      {/* Course List */}
      <CourseList
        searchKeyword={searchKeyword}
        selectedCategory={selectedCategory}
      />
    </div>
  );
};

export default AllCoursesPage;
