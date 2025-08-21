import React from "react";
import { FaBook } from "react-icons/fa";

function StudentList({ students }) {
  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>
        <FaBook color="blue" /> Students
      </h2>
      <ul>
        {students.map((s, idx) => (
          <li key={idx}>
            {s.name} - {s.department} - {s.marks}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
