const express = require("express");
const router = express.Router();
const { submitLead } = require("../controllers/leadcontroller");

router.post("/submitLead", submitLead);

module.exports = router;
