import { isRecentDuplicate } from './messageStore.js';

const ignoreEmpty = ({ message }) =>
  !message || !message.trim() ? 'empty_message' : null;

const ignoreDuplicate = ({ sender, message }) =>
  isRecentDuplicate(sender, message) ? 'duplicate_message' : null;

export const rules = [ignoreEmpty, ignoreDuplicate];

export function runRules(payload) {
  for (const rule of rules) {
    const reason = rule(payload);
    if (reason) return reason;
  }
  return null;
}
