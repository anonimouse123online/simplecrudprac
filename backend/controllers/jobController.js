let jobs = [
{ id: 1, tittle: 'software developer', company: 'tech corp', location: 'new york', salary: 120000 },
{ id: 2, tittle: 'data scientist', company: 'data inc', location: 'san francisco', salary: 130000 },
{ id: 3, tittle: 'product manager', company: 'business solutions', location: 'boston', salary: 110000 },
]

export const getJobs = (req, res) => {
    res.json(jobs);[]
};



export const addJob = (req, res) => {
  try {
    const { title, company, location } = req.body;

    if (!title || !company || !location) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newJob = {
      id: jobs.length + 1,
      title,
      company,
      location
    };

    jobs.push(newJob);
    res.status(201).json(newJob);
  } catch (error) {
    console.error(error); // logs in backend console
    res.status(500).json({ error: "Server error" });
  }
};


export const updateJob = (req, res) => {
    const { id } = req.params;
    const { tittle, company, location} = req.bpdy;
    const job = jpbs.find(j => j.id === parseInt(id));
    if(!jobs) return res.status(404).json({error: "Job aint here!"});

    jobt.title = tittle || job.tittle;
    job.company = company || job.company;
    job.location = location || job.location;

    res.json(job);
};
export const deleteJob = (req, res) => {
    const { id } = req.params;
    const index = jobs.findIndex(j => j.id === parseInt(id));
    if( index === -1) return res.status(404).json({error: "Job aint here man!"});
    
    const deletedJob = jobs.splice(index, 1);
    res.json(deletedJob[0]);
};  