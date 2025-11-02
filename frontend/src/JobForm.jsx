import { useState, useEffect } from "react";

function JobForm({ fetchJobs, editingJob, setEditingJob, jobs, setJobs }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    if (editingJob) {
      setTitle(editingJob.title);
      setCompany(editingJob.company);
      setLocation(editingJob.location);
    }
  }, [editingJob]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingJob) {
      // Update job
      fetch(`http://localhost:5000/api/jobs/${editingJob.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, company, location }),
      })
        .then(res => res.json())
        .then(updatedJob => {
          setJobs(jobs.map(j => j.id === updatedJob.id ? updatedJob : j));
          resetForm();
        })
        .catch(console.error);
    } else {
      // Add job
      fetch("http://localhost:5000/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, company, location }),
      })
        .then(res => res.json())
        .then(newJob => {
          setJobs([...jobs, newJob]);
          resetForm();
        })
        .catch(console.error);
    }
  };

  const resetForm = () => {
    setTitle("");
    setCompany("");
    setLocation("");
    setEditingJob(null);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      <input
        type="text"
        placeholder="Job Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
        style={{ flex: "1" }}
      />
      <input
        type="text"
        placeholder="Company"
        value={company}
        onChange={e => setCompany(e.target.value)}
        required
        style={{ flex: "1" }}
      />
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={e => setLocation(e.target.value)}
        required
        style={{ flex: "1" }}
      />
      <button type="submit" style={{ flex: "0 0 100px" }}>
        {editingJob ? "Update" : "Add"}
      </button>
      {editingJob && <button type="button" onClick={resetForm}>Cancel</button>}
    </form>
  );
}

export default JobForm;
