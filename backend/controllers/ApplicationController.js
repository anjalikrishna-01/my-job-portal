const Application = require("../models/Application");

const applyJob = async (req, res) => {
  try {
    const { userId, jobId } = req.body;

    // Check if user already applied
    const alreadyApplied = await Application.findOne({
      userId,
      jobId,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        message: "You have already applied for this job",
      });
    }

    const application = await Application.create({
      userId,
      jobId,
    });

    res.status(201).json({
      message: "Job Applied Successfully",
      application,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  applyJob,
};