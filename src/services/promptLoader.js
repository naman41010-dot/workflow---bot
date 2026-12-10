 import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';

const FALLBACK = 'You are a helpful assistant. Reply briefly and politely.';
let cached = null;

export async function loadSystemPrompt({ refresh = false } = {}) {
  if (config.prompt.inline) return config.prompt.inline;
  if (cached && !refresh) return cached;

  try {
    const file = path.resolve(process.cwd(), config.prompt.path);
    cached = (await readFile(file, 'utf8')).trim() || FALLBACK;
  } catch (err) {
    console.warn(`[prompt] could not read ${config.prompt.path}, using fallback`);
    cached = FALLBACK;
  }
  return cached;
}
