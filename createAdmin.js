require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("./models/Admin");

const createAdminAccount = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const username = "aman_admin"; // Change this to your preferred username
  const password = "admin@123"; // Change this to a real password

  const adminExists = await Admin.findOne({ username });
  if (adminExists) {
    console.log("Admin already exists!");
    process.exit();
  }

  const admin = new Admin({ username, password });
  await admin.save();

  console.log("Admin account created successfully!");
  process.exit();
};

createAdminAccount();
