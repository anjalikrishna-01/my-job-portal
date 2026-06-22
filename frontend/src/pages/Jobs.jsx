import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const location = useLocation();

  const searchQuery =
    new URLSearchParams(location.search)
      .get("search")
      ?.toLowerCase() || "";

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/jobs"
      );
      setJobs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const applyJob = async (jobId) => {
    alert("Apply button clicked");

    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      if (!user) {
        alert("Please login first");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/applications/apply",
        {
          userId: user._id,
          jobId: jobId,
        }
      );

      alert(res.data.message);
    } catch (error) {
      console.log(error);
      alert("Application Failed");
    }
  };
  const filteredJobs = jobs.filter(
  (job) =>
    job.title.toLowerCase().includes(searchQuery) ||
    job.company.toLowerCase().includes(searchQuery) ||
    job.location.toLowerCase().includes(searchQuery)
);

  return (
    <>
      <Navbar />

      <div className="jobs-container">
        <div className="jobs-header">
          <h1>Available Jobs 🚀</h1>
          <p>Find your dream job today.</p>
        </div>

        <div className="jobs-grid">
          {filteredJobs.map((job) => (
            <div className="job-card" key={job._id}>
              <h2>{job.title}</h2>

              <p>
                <strong>Company:</strong> {job.company}
              </p>

              <p>
                <strong>Location:</strong> {job.location}
              </p>

              <p>
                <strong>Salary:</strong> {job.salary}
              </p>

              <p>{job.description}</p>

              <button
                className="apply-btn"
                onClick={() => applyJob(job._id)}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Jobs;