import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: String,
  image: String,
  price: Number,
  instructor: String,
  category: String,
  rating: Number,
}, { timestamps: true });

const CourseModel = mongoose.model("Course", courseSchema);
export default CourseModel;
