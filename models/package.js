const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },

    duration: {
      type: String, // e.g., "5 Days / 4 Nights"
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String, // We will store the Cloudinary/Image link here
      required: true,
    },
    category: {
      type: String,
      required: true,

      default: "Domestic",
    },
  },
  { timestamps: true }, // Automatically adds createdAt and updatedAt dates
);

const Package = mongoose.model("Package", packageSchema);
module.exports = Package;
