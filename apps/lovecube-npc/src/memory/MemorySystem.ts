interface Memory {
  id: string;
  content: string;
  embedding: number[];
  importance: number;
  timestamp: Date;
}

export class MemorySystem {
  private memories: Map<string, Memory[]> = new Map();

  async storeMemory(npcId: string, content: string, importance: number): Promise<void> {
    const memory: Memory = {
      id: `${Date.now()}_${Math.random()}`,
      content,
      embedding: [], // TODO: Generate embedding
      importance,
      timestamp: new Date(),
    };

    if (!this.memories.has(npcId)) {
      this.memories.set(npcId, []);
    }
    this.memories.get(npcId)!.push(memory);
  }

  async retrieveMemories(npcId: string, query: string, limit: number = 5): Promise<Memory[]> {
    const npcMemories = this.memories.get(npcId) || [];
    // TODO: Implement vector similarity search
    return npcMemories.slice(-limit);
  }
}
