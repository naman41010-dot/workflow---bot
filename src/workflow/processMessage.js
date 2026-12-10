import { runRules } from './rules.js';
import { remember } from './messageStore.js';
import { loadSystemPrompt } from '../services/promptLoader.js';
import { generateReply } from '../services/llm.js';
import { sendMessage } from '../messaging/index.js';

export async function processMessage({ sender, message, timestamp }) {
  // 1. Rules
  const skipReason = runRules({ sender, message, timestamp });
  if (skipReason) {
    console.log(`[workflow] skipped (${skipReason}) from ${sender}`);
    return { status: 'ignored', reason: skipReason };
  }
  remember(sender, message);

  // 2. Business prompt
  const systemPrompt = await loadSystemPrompt();

  // 3. LLM reply
  const reply = await generateReply({ systemPrompt, userMessage: message });

  // 4. Outgoing message (provider-agnostic)
  const delivery = await sendMessage({ to: sender, text: reply });

  return { status: 'replied', reply, delivery };
}
