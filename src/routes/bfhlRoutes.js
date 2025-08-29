const express = require("express");
const { processBFHL, getBFHL } = require("../controllers/bfhlController");

const router = express.Router();

router.post("/bfhl", processBFHL);

router.get("/bfhl", getBFHL);

module.exports = router;
