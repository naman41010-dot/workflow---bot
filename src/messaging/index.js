import { config } from '../config.js';
import consoleProvider from './providers/console.js';
import httpProvider from './providers/http.js';

const providers = {
  console: consoleProvider,
  http: httpProvider,
  // whatsapp: whatsappProvider,
  // telegram: telegramProvider,
};

const provider = providers[config.messaging.provider];
if (!provider) {
  throw new Error(`Unknown MESSAGING_PROVIDER: "${config.messaging.provider}"`);
}

export async function sendMessage({ to, text }) {
  return provider.send({ to, text });
}
