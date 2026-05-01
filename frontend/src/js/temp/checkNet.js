import { MongoClient } from 'mongodb';

async function isMongoDBOnline(mongoUrl, port, options = {}) {
  const client = new MongoClient(mongoUrl, options);
  try {
    await client.connect();
    // Perform a simple operation (like getting a database) to confirm connectivity
    const db = await client.db('test');
    await db.listDatabases(); // Check if databases exist
    console.log("MongoDB connection successful");
    return true;
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    return false;
  } finally {
    if (client) {
      await client.close(); // Always close the connection
    }
  }
}


async function main() {
  // const mongoUrl = 'mongodb://192.168.1.29:27017'; // Replace with your MongoDB URL
  const mongoUrl = 'mongodb://localhost:27017'; // Replace with your MongoDB URL
  const isOnline = await isMongoDBOnline(mongoUrl);

  if (isOnline) {
    console.log('MongoDB server is online!');
  } else {
    console.log('MongoDB server is offline.');
  }
}

main();
