import React from "react";
import { FaChartBar } from "react-icons/fa";

function DepartmentAvg({ averages }) {
  if (!averages || averages.length === 0) {
    return <p>No average data available</p>;
  }

  return (
    <div>
      <h2>
        <FaChartBar color="purple" /> Average Marks per Department
      </h2>
      <ul>
        {averages.map((a, idx) => (
          <li key={idx}>
            {a._id}: {a.averageMarks ? a.averageMarks.toFixed(2) : 0}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DepartmentAvg;
