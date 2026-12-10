import 'dotenv/config';

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const config = {
  port: Number(process.env.PORT) || 3000,

  llm: {
    apiKey: required('LLM_API_KEY'),
    baseUrl: process.env.LLM_BASE_URL || 'https://api.openai.com/v1',
    model: process.env.LLM_MODEL || 'gpt-4o-mini',
    timeoutMs: Number(process.env.LLM_TIMEOUT_MS) || 20000,
  },

  prompt: {
    inline: process.env.SYSTEM_PROMPT || null,
    path: process.env.SYSTEM_PROMPT_PATH || './prompts/system.txt',
  },

  dedupe: {
    windowMs: Number(process.env.DUPLICATE_WINDOW_MS) || 60000,
    maxStored: Number(process.env.MAX_STORED_MESSAGES) || 1000,
  },

  messaging: {
    provider: process.env.MESSAGING_PROVIDER || 'console',
    outboundUrl: process.env.OUTBOUND_WEBHOOK_URL || '',
    outboundToken: process.env.OUTBOUND_API_TOKEN || '',
  },
};
