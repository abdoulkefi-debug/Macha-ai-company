
const express = require("express");
const router = express.Router();

const { managerDecision } = require("./ai-manager");
const { getCompanyDashboard } = require("./company-manager");

router.get("/dashboard", (req, res) => {
  res.json(getCompanyDashboard());
});

router.post("/command", (req, res) => {
  try {
    const result = managerDecision(req.body.instruction);
    res.json({ success: true, result });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

module.exports = router;
