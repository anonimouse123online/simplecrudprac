import express from 'express';
import cors from 'cors';
import jobRoutes from "./routes/jobRoutes.js";

const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/jobs", jobRoutes);

app.get("/", (res, req) => res.send("Hello im working"));

const PORT = 5000;

app.listen(PORT, () =>  console.log('server running at http://localhost:${PORT}'));

