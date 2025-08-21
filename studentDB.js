// studentDB.js
const { MongoClient } = require("mongodb");

// MongoDB connection string (replace with your connection URL if needed)
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB ✅");

    const db = client.db("schoolDB");
    const students = db.collection("students");

    // 1. CREATE - Insert Students
    await students.insertMany([
      { name: "Alice", rollNo: 1, department: "CSE", marks: 85 },
      { name: "Bob", rollNo: 2, department: "IT", marks: 78 },
      { name: "Charlie", rollNo: 3, department: "CSE", marks: 92 },
      { name: "David", rollNo: 4, department: "ECE", marks: 74 },
    ]);
    console.log("Students inserted ✅");

    // 2. READ - Find all students
    const allStudents = await students.find().toArray();
    console.log("All Students:", allStudents);

    // 3. UPDATE - Update marks of a student
    await students.updateOne({ rollNo: 2 }, { $set: { marks: 82 } });
    console.log("Updated Bob's marks ✅");

    // 4. DELETE - Remove a student
    await students.deleteOne({ rollNo: 4 });
    console.log("Deleted David ✅");

    // 5. AGGREGATION - Average marks per department
    const avgMarks = await students
      .aggregate([
        { $group: { _id: "$department", avgMarks: { $avg: "$marks" } } },
      ])
      .toArray();

    console.log("Average Marks per Department:", avgMarks);
  } finally {
    await client.close();
  }
}

run().catch(console.dir);
