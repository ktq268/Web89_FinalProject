import CourseModel from "../models/course.model.js";
import mongoose from "mongoose";
export const getCourses = async (req, res) => {
  try {
    const courses = await CourseModel.find();
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server khi lấy danh sách khóa học" });
  }
};


export const getCourseById = async (req, res) => {
  const { id } = req.params;
  
  // Kiểm tra định dạng ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "ID không hợp lệ" });
  }
  
  try {
    const course = await CourseModel.findById(id); // Sử dụng CourseModel
    if (!course) {
      return res.status(404).json({ message: "Không tìm thấy khóa học" });
    }
    res.status(200).json(course);
  } catch (error) {
    console.error("Error fetching course:", error); // Log chi tiết lỗi
    res.status(500).json({ message: "Lỗi server khi lấy chi tiết khóa học" });
  }
};
