const jwt = require("jsonwebtoken");
const Admin = require("../models/admin");

const protect = async (req, res, next) => {
  let token;

  // Check if the request has an authorization header starting with "Bearer"
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // Extract the token
      token = req.headers.authorization.split(" ")[1];
      
      // Verify the token using your secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Find the admin in the database (excluding the password) and attach to request
      req.admin = await Admin.findById(decoded.id).select("-password");
      next(); // Let the request pass through
    } catch (error) {
      res.status(401).json({ success: false, message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ success: false, message: "Not authorized, no token" });
  }
};

module.exports = { protect };