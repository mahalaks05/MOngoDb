// Import MongoDB driver
const { MongoClient } = require("mongodb");

// Connection URL (local MongoDB)
const url = "mongodb://127.0.0.1:27017/";
const client = new MongoClient(url);

// Database name
const dbName = "myLibrary";

async function run() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log("✅ Connected successfully to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection("books");

    // Insert one document
    const insertResult = await collection.insertOne({
      title: "React Guide",
      author: "Admin",
    });
    console.log("📚 Inserted document:", insertResult.insertedId);

    // Fetch documents
    const findResult = await collection.find({}).toArray();
    console.log("📖 Found documents:", findResult);
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
  }
}

run();
