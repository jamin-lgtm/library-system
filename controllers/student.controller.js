const Student = require("../models/Student");

// CREATE STUDENT
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL STUDENTS
exports.getStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};

// GET ONE STUDENT
exports.getStudentById = async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
};