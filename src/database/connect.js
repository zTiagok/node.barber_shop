const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://${process.env.DATABASE_USERNAME}:${process.env.DATABASE_PASSWORD}@barbershop.trtbwpf.mongodb.net/?appName=Barbershop`,
    );
    console.log("Connected to database successfully!");
  } catch (error) {
    return console.error("Error connecting to database:", error);
  }
};

module.exports = connectToDatabase;
