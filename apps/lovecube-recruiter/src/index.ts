import express from 'express';

const app = express();
app.use(express.json());

app.post('/resume/parse', async (req, res) => {
  const { resume } = req.body;
  res.json({ parsed: {} });
});

app.post('/candidate/match', async (req, res) => {
  const { jobDescription } = req.body;
  res.json({ matches: [] });
});

const PORT = process.env.PORT || 3008;
app.listen(PORT, () => console.log(`Recruiter service on port ${PORT}`));
