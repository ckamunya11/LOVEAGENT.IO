import express from 'express';

const app = express();
app.use(express.json());

app.post('/code/generate', async (req, res) => {
  const { prompt, language } = req.body;
  // TODO: Implement code generation
  res.json({ code: `// Generated ${language} code\n// ${prompt}` });
});

app.post('/code/review', async (req, res) => {
  const { code } = req.body;
  // TODO: Implement code review
  res.json({ suggestions: ['Looks good!'] });
});

app.post('/code/refactor', async (req, res) => {
  const { code } = req.body;
  // TODO: Implement refactoring
  res.json({ refactored: code });
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Coder service on port ${PORT}`));
