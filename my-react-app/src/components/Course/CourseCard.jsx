import { AiFillStar } from "react-icons/ai";
import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  if (!course) return null; // tránh lỗi nếu course không tồn tại

  return (
    <Link to={`/courses/${course._id}`}>
      <div className="border p-4 rounded-lg shadow hover:shadow-lg transition">
        <img
          src={course.image || "/placeholder.jpg"}
          alt={course.title || "Course Image"}
          className="h-40 w-full object-cover rounded mb-4"
        />
        <h3 className="text-xl font-semibold mb-2">
          {course.title || "No title"}
        </h3>
        <p className="text-gray-600 mb-2">
          {(course.description || "No description").slice(0, 60)}...
        </p>
        <p className="text-gray-600 flex items-center gap-2">
          Duration: {course.duration || "N/A"} |
          <span className="flex items-center gap-1 text-yellow-500">
            {course.rating ?? "N/A"} <AiFillStar />
          </span>
        </p>
      </div>
    </Link>
  );
};

export default CourseCard;
