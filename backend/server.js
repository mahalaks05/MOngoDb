const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// ✅ Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  department: String,
  marks: Number,
});

const Student = mongoose.model("Student", studentSchema);

// ✅ Default students data
const defaultStudents = [
  { name: "Divya", department: "CSE", marks: 92 },
  { name: "Keerthi", department: "CSE", marks: 85 },
  { name: "Maha", department: "ECE", marks: 70 },
  { name: "Shakthi", department: "ECE", marks: 80 },
];

// ✅ Insert default data if DB is empty
Student.countDocuments().then((count) => {
  if (count === 0) {
    Student.insertMany(defaultStudents)
      .then(() => console.log("✅ Default students inserted"))
      .catch((err) => console.error(err));
  }
});

// ✅ Get all students
app.get("/api/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// ✅ Get average marks per department
app.get("/api/students/average", async (req, res) => {
  try {
    const averages = await Student.aggregate([
      {
        $group: {
          _id: "$department",
          averageMarks: { $avg: "$marks" },
        },
      },
    ]);
    res.json(averages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
