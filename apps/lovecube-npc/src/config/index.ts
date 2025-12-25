import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3001', 10),
  openaiKey: process.env.OPENAI_API_KEY || '',
  anthropicKey: process.env.ANTHROPIC_API_KEY || '',
  vectorDbUrl: process.env.VECTOR_DB_URL || '',
  ttsProvider: process.env.TTS_PROVIDER || 'elevenlabs',
};
