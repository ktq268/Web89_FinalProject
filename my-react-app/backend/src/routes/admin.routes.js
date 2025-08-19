import express from "express";
import { verifyAdmin } from "../middlewares/verifyAdmin.js"
import Course from "../models/course.model.js";

const router = express.Router();

// Lấy tất cả khóa học (chỉ admin)
router.get("/courses", verifyAdmin, async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy danh sách khóa học", error });
  }
});

// Thêm mới khóa học (chỉ admin)
router.post("/courses", verifyAdmin, async (req, res) => {
  try {
    const { title, category, price, description, image, rating } = req.body;

    const newCourse = new Course({
      title,
      category,
      price,
      description,
      image,
      rating: rating || 0,
    });

    await newCourse.save();
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi thêm khóa học", error });
  }
});

//  Cập nhật khóa học (chỉ admin)
router.put("/courses/:id", verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedCourse = await Course.findByIdAndUpdate(id, updates, { new: true });

    if (!updatedCourse) {
      return res.status(404).json({ message: "Không tìm thấy khóa học" });
    }

    res.json(updatedCourse);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi cập nhật khóa học", error });
  }
});

// Xóa khóa học (chỉ admin)
router.delete("/courses/:id", verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCourse = await Course.findByIdAndDelete(id);

    if (!deletedCourse) {
      return res.status(404).json({ message: "Không tìm thấy khóa học" });
    }

    res.json({ message: "Xóa khóa học thành công" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi xóa khóa học", error });
  }
});

export default router;
