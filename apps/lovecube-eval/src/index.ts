import express from 'express';

const app = express();
app.use(express.json());

app.post('/benchmark/run', async (req, res) => {
  const { test } = req.body;
  res.json({ results: {}, duration: 0 });
});

app.get('/metrics', async (req, res) => {
  res.json({ metrics: [] });
});

const PORT = process.env.PORT || 3010;
app.listen(PORT, () => console.log(`Eval service on port ${PORT}`));
