
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing.");
    }

    await mongoose.connect(mongoURI);

    console.log("MongoDB Connected Successfully");
    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);

    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();

    console.log(
      "AVAILABLE COLLECTIONS:",
      collections.map((collection) => collection.name)
    );

    const usersCollection = mongoose.connection.db.collection("users");

    console.log(
      "TOTAL USERS IN DATABASE:",
      await usersCollection.countDocuments()
    );

    console.log(
      "EMAILS IN DATABASE:",
      await usersCollection.distinct("email")
    );

  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
