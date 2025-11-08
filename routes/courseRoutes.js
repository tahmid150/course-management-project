const express = require("express");
const router = express.Router();
const {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");
const { protect } = require("../middlewares/authMiddleware");

router.route("/").get(protect, getCourses).post(protect, createCourse);
router.route("/:id").get(protect, getCourseById).put(protect, updateCourse).delete(protect, deleteCourse);

module.exports = router;
