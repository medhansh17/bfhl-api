const express = require("express");
const { processBFHL, getBFHL } = require("../controllers/bfhlController");

const router = express.Router();

// POST /bfhl - Main API endpoint
router.post("/bfhl", processBFHL);

// GET /bfhl - For operation code retrieval
router.get("/bfhl", getBFHL);

module.exports = router;
