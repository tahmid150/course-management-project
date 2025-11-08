const Course = require("../models/Course");

exports.createCourse = async (req, res) => {
  const course = new Course({ ...req.body, user: req.user.id });
  const createdCourse = await course.save();
  res.status(201).json(createdCourse);
};

exports.getCourses = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};

exports.getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (course) res.json(course);
  else res.status(404).json({ message: "Course not found" });
};

exports.updateCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  Object.assign(course, req.body);
  const updatedCourse = await course.save();
  res.json(updatedCourse);
};

exports.deleteCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  await course.remove();
  res.json({ message: "Course removed" });
};
