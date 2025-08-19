import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    image: "",
    price: "",
    description: "",
  });

  const [editingCourse, setEditingCourse] = useState(null);

  // lấy token từ localStorage
  const token = localStorage.getItem("token");

  // Fetch courses
  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8080/api/admin/courses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourses(res.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setMessage("Không thể tải danh sách khóa học");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new course
  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:8080/api/admin/courses",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage("Thêm khóa học thành công!");
      setFormData({ title: "", category: "", image: "", price: "", description: "" });
      fetchCourses();
    } catch (err) {
      console.error(err);
      setMessage("Lỗi khi thêm khóa học");
    }
  };

  // Delete course
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa khóa học này?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/admin/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Xóa khóa học thành công!");
      fetchCourses();
    } catch (err) {
      console.error(err);
      setMessage("Lỗi khi xóa khóa học");
    }
  };

  // Start editing
  const handleEditClick = (course) => {
    setEditingCourse(course);
    setFormData(course);
  };

  // Update course
  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:8080/api/admin/courses/${editingCourse._id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage("Cập nhật khóa học thành công!");
      setEditingCourse(null);
      setFormData({ title: "", category: "", image: "", price: "", description: "" });
      fetchCourses();
    } catch (err) {
      console.error(err);
      setMessage("Lỗi khi cập nhật khóa học");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen mt-2">
      <h2 className="text-3xl font-bold mb-4">Admin Dashboard</h2>
      {message && <div className="mb-4 text-green-600">{message}</div>}

      {/* Form thêm / chỉnh sửa */}
      <form
        onSubmit={editingCourse ? handleUpdateCourse : handleAddCourse}
        className="mb-6 p-4 bg-white shadow rounded grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <input
          type="text"
          name="title"
          placeholder="Tên khóa học"
          value={formData.title}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded"
        />
        <input
          type="text"
          name="category"
          placeholder="Danh mục"
          value={formData.category}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded"
        />
        <input
          type="text"
          name="image"
          placeholder="Link ảnh"
          value={formData.image}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded"
        />
        <input
          type="number"
          name="price"
          placeholder="Giá"
          value={formData.price}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded"
        />
        <textarea
          name="description"
          placeholder="Mô tả"
          value={formData.description}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded col-span-1 md:col-span-2"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded col-span-1 md:col-span-2"
        >
          {editingCourse ? "Cập nhật khóa học" : "Thêm khóa học"}
        </button>
      </form>

      {/* Danh sách khoá học */}
      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300 bg-white shadow">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Tên khóa học</th>
              <th className="border px-4 py-2">Danh mục</th>
              <th className="border px-4 py-2">Giá</th>
              <th className="border px-4 py-2">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course._id}>
                <td className="border px-4 py-2">{course.title}</td>
                <td className="border px-4 py-2">{course.category}</td>
                <td className="border px-4 py-2">${course.price}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => handleEditClick(course)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(course._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
