import express from 'express';
import { NPCManager } from './npc/NPCManager';
import { MemorySystem } from './memory/MemorySystem';
import { config } from './config';

const app = express();
app.use(express.json());

const npcManager = new NPCManager();
const memorySystem = new MemorySystem();

// Create NPC
app.post('/npc/create', async (req, res) => {
  const { name, personality, background } = req.body;
  const npc = await npcManager.createNPC(name, personality, background);
  res.json({ success: true, npc });
});

// NPC interaction
app.post('/npc/interact', async (req, res) => {
  const { npcId, playerId, message } = req.body;
  const response = await npcManager.interact(npcId, playerId, message);
  res.json({ response });
});

// Get NPC info
app.get('/npc/:id', async (req, res) => {
  const npc = await npcManager.getNPC(req.params.id);
  res.json(npc || { error: 'NPC not found' });
});

app.listen(config.port, () => {
  console.log(`NPC service listening on port ${config.port}`);
});
