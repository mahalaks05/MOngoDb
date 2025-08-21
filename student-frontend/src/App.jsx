import React, { useEffect, useState } from "react";
import axios from "axios";
import StudentList from "./components/StudentList";
import DepartmentAvg from "./components/DepartmentAvg";

function App() {
  const [students, setStudents] = useState([]);
  const [averages, setAverages] = useState([]);

  // Fetch students
  const fetchStudents = async () => {
    const res = await axios.get("/api/students");
    setStudents(res.data);
  };

  // Fetch averages
  const fetchAverages = async () => {
    const res = await axios.get("/api/students/average");
    setAverages(res.data);
  };

  useEffect(() => {
    fetchStudents();
    fetchAverages();
  }, []);

  return (
    <div style={{ margin: "40px" }}>
      <StudentList students={students} />
      <DepartmentAvg averages={averages} />
    </div>
  );
}

export default App;
