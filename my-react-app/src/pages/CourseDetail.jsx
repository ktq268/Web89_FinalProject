import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const CourseDetail = () => {
  const { id } = useParams(); // id là _id trong MongoDB
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/courses/${id}`);
        setCourse(res.data); // MongoDB trả object, không cần .data.course
      } catch (err) {
        setError("Lỗi server khi lấy chi tiết khóa học");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error || !course) return <p>{error || "Không tìm thấy khóa học!"}</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <img
        src={course.image}
        alt={course.title}
        className="w-full rounded mb-6"
      />
      <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
      <p className="text-gray-600 mb-4">{course.description}</p>
      <p className="text-lg font-semibold mb-2">Price: ${course.price}</p>
      <p className="text-lg">Rating: {course.rating}</p>
      <button
        onClick={() => navigate("/courses")}
        className="mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded"
      >
        ← Back to Courses
      </button>
    </div>
  );
};

export default CourseDetail;
