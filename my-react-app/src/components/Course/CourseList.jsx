import React, { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import axios from "axios";

const CourseList = ({ searchKeyword = "", selectedCategory = "" }) => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/courses");
        setCourses(res.data); // giả sử res.data là mảng các khóa học
      } catch (err) {
        console.error("Lỗi khi fetch courses:", err);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesKeyword = course.title
      .toLowerCase()
      .includes(searchKeyword.toLowerCase());
    const matchesCategory =
      selectedCategory === "" || course.category === selectedCategory;

    return matchesKeyword && matchesCategory;
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredCourses.map((course) => (
        <CourseCard key={course._id || course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseList;
