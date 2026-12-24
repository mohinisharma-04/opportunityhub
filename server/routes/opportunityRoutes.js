const express = require("express");
const {
  createOpportunity,
  getOpportunities,
  getOpportunityById,
} = require("../controllers/opportunityController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/", protect, getOpportunities);
router.get("/:id", protect, getOpportunityById);
router.post("/", protect, adminOnly, createOpportunity);

module.exports = router;
