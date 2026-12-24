const express = require("express");
const c = require("../controllers/applicationController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();
router.use(protect);

router.get("/", c.getApplications);
router.post("/", c.saveOpportunity);
router.patch("/:id", c.updateApplication);
router.delete("/:id", c.deleteApplication);

module.exports = router;
