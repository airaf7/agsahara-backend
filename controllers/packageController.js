const Package = require("../models/package");

// @desc    Get all packages (Public - anyone can see this)
const getPackages = async (req, res) => {
  try {
    const packages = await Package.find({});
    res.json({ success: true, data: packages });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// @desc    Create a package (Protected - Admin only)
// @desc    Create a package (Protected - Admin only)
const createPackage = async (req, res) => {
  try {
    const { title, destination, duration, description, category } = req.body;

    // Check if an image was uploaded
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Please upload an image" });
    }

    const newPackage = new Package({
      title,
      destination,

      duration,
      description,
      imageUrl: req.file.path, // <-- Cloudinary saves the secure image link here!
      category,
    });

    const savedPackage = await newPackage.save();
    res.status(201).json({ success: true, data: savedPackage });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Failed to create package" });
  }
};

// @desc    Delete a package (Protected - Admin only)
const deletePackage = async (req, res) => {
  try {
    const packageId = req.params.id;
    const deletedPackage = await Package.findByIdAndDelete(packageId);

    if (deletedPackage) {
      res.json({ success: true, message: "Package removed" });
    } else {
      res.status(404).json({ success: false, message: "Package not found" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// This export line at the bottom is crucial!
module.exports = { getPackages, createPackage, deletePackage };
