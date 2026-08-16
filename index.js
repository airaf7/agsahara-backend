const express = require("express");
const cors = require("cors");
require("dotenv").config();
const leadRoutes = require("./routes/leadroutes");
const connectDB = require("./config/db");
console.log("Checking Railway Secret:", process.env.MONGO_URI); // Change MONGO_URI to your actual name
connectDB();

const app = express();
app.use(
  cors({
    origin: [
      "agsahara.com",
      "http://localhost:3000",
      "http://localhost:5173",
      "https://www.agsahara.com",
      "https://agsahara.vercel.app",
      "https://agsahara.com",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  }),
);
app.use(express.json());

app.use("/api", leadRoutes);
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/packages", require("./routes/packageRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
