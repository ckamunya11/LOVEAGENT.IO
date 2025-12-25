import express from 'express';
import { AgentOrchestrator } from './orchestrator/AgentOrchestrator';

const app = express();
app.use(express.json());

const orchestrator = new AgentOrchestrator();

app.post('/agent/chat', async (req, res) => {
  const { message, context } = req.body;
  const response = await orchestrator.processChat(message, context);
  res.json({ response });
});

app.post('/agent/task', async (req, res) => {
  const { task, parameters } = req.body;
  const result = await orchestrator.executeTask(task, parameters);
  res.json({ result });
});

app.get('/agent/status', (req, res) => {
  res.json({ status: 'active', uptime: process.uptime() });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Agent service listening on port ${PORT}`);
});
