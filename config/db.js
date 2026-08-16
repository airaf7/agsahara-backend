const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("THE MONGO URI IS: ", process.env.MONGO_URI);
    mongoose.connect(process.env.MONGO_URI);
    const conn = await mongoose.connect(process.env.MONGO_URI);
    // console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Stop the server if the database fails to connect
  }
};

module.exports = connectDB;
