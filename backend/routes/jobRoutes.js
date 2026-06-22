const express = require("express");
const router = express.Router();

const Job = require("../models/Job");

router.get("/", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

router.get("/seed", async (req, res) => {
  await Job.deleteMany({});

  await Job.insertMany([
    {
      title: "MERN Stack Developer",
      company: "Google",
      location: "Bangalore",
      salary: "12 LPA",
      description: "Develop full stack applications",
    },
    {
      title: "Frontend Developer",
      company: "Microsoft",
      location: "Hyderabad",
      salary: "10 LPA",
      description: "Build React applications",
    },
    {
      title: "Backend Developer",
      company: "Amazon",
      location: "Kochi",
      salary: "9 LPA",
      description: "Develop Node.js APIs",
    },
    {
      title: "UI/UX Designer",
      company: "Adobe",
      location: "Pune",
      salary: "8 LPA",
      description: "Design user interfaces",
    },
    {
      title: "Software Engineer",
      company: "Infosys",
      location: "Chennai",
      salary: "7 LPA",
      description: "Develop software solutions",
    },
    {
      title: "React Developer",
      company: "TCS",
      location: "Trivandrum",
      salary: "6.5 LPA",
      description: "Develop React web applications",
    },
    {
      title: "Node.js Developer",
      company: "Wipro",
      location: "Kolkata",
      salary: "7.5 LPA",
      description: "Build scalable backend services",
    },
    {
      title: "Data Analyst",
      company: "Accenture",
      location: "Mumbai",
      salary: "8 LPA",
      description: "Analyze business data and reports",
    },
    {
      title: "DevOps Engineer",
      company: "IBM",
      location: "Bangalore",
      salary: "11 LPA",
      description: "Manage deployment pipelines",
    },
    {
      title: "Cyber Security Analyst",
      company: "Deloitte",
      location: "Delhi",
      salary: "9.5 LPA",
      description: "Monitor and secure systems",
    },
  ]);

  res.send("10 Jobs Added Successfully");
});

module.exports = router;