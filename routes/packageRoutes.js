const express = require("express");
const router = express.Router();
const {
  getPackages,
  createPackage,
  deletePackage,
} = require("../controllers/packageController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../config/cloudinary.js"); // <-- 1. Import our Multer upload config

router.get("/", getPackages);

// <-- 2. Add "upload.single('image')" before the createPackage controller
router.post("/add", protect, upload.single("image"), createPackage);

router.delete("/:id", protect, deletePackage);

module.exports = router;
