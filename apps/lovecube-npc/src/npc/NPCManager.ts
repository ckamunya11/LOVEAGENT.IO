import { v4 as uuidv4 } from 'uuid';

interface NPC {
  id: string;
  name: string;
  personality: any;
  background: string;
  memory: string[];
}

export class NPCManager {
  private npcs: Map<string, NPC> = new Map();

  async createNPC(name: string, personality: any, background: string): Promise<NPC> {
    const npc: NPC = {
      id: uuidv4(),
      name,
      personality,
      background,
      memory: [],
    };
    this.npcs.set(npc.id, npc);
    return npc;
  }

  async getNPC(id: string): Promise<NPC | undefined> {
    return this.npcs.get(id);
  }

  async interact(npcId: string, playerId: string, message: string): Promise<string> {
    const npc = this.npcs.get(npcId);
    if (!npc) return 'NPC not found';

    // TODO: Integrate with LLM for response generation
    const response = `${npc.name} says: Hello! (AI integration coming soon)`;
    npc.memory.push(`Player: ${message}`);
    npc.memory.push(`${npc.name}: ${response}`);

    return response;
  }
}
