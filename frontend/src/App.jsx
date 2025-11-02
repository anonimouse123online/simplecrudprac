import { useEffect, useState } from "react";
import JobForm from "./JobForm.jsx";

function App() {
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);

  // Fetch jobs
  const fetchJobs = () => {
    fetch("http://localhost:5000/api/jobs")
      .then(res => res.json())
      .then(setJobs)
      .catch(console.error);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Delete job
  const deleteJob = (id) => {
    fetch(`http://localhost:5000/api/jobs/${id}`, { method: "DELETE" })
      .then(res => res.json())
      .then(() => setJobs(jobs.filter(j => j.id !== id)))
      .catch(console.error);
  };

  return (
    <div style={{ maxWidth: "700px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>Job Management</h1>

      {/* Job Form */}
      <JobForm
        fetchJobs={fetchJobs}
        editingJob={editingJob}
        setEditingJob={setEditingJob}
        jobs={jobs}
        setJobs={setJobs}
      />

      {/* Job List */}
      <ul style={{ padding: 0, listStyle: "none", marginTop: "30px" }}>
        {jobs.map(job => (
          <li key={job.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
            <span>{job.title} @ {job.company} ({job.location})</span>
            <div>
              <button
                onClick={() => setEditingJob(job)}
                style={{ marginRight: "5px" }}
              >
                Edit
              </button>
              <button onClick={() => deleteJob(job.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
