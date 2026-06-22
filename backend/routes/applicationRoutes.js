const express = require("express");
const router = express.Router();

const {
  applyJob,
} = require("../controllers/applicationController");

const Application = require("../models/Application");

router.post("/apply", applyJob);

router.get("/", async (req, res) => {
  const applications = await Application.find();
  res.json(applications);
});

// ADD THIS ROUTE
router.get("/:userId", async (req, res) => {
  try {
    const applications = await Application.find({
      userId: req.params.userId,
    });

    res.json(applications);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;