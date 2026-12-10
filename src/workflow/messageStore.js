import { config } from '../config.js';

const store = new Map(); // key -> timestamp (ms)

const makeKey = (sender, message) =>
  `${sender}::${message.trim().toLowerCase()}`;

function prune(now) {
  for (const [key, ts] of store) {
    if (now - ts > config.dedupe.windowMs) store.delete(key);
  }
  // Hard cap: Map keeps insertion order, so drop the oldest first
  while (store.size > config.dedupe.maxStored) {
    store.delete(store.keys().next().value);
  }
}

export function isRecentDuplicate(sender, message, now = Date.now()) {
  prune(now);
  const ts = store.get(makeKey(sender, message));
  return ts !== undefined && now - ts <= config.dedupe.windowMs;
}

export function remember(sender, message, now = Date.now()) {
  const key = makeKey(sender, message);
  store.delete(key); // re-insert to refresh order
  store.set(key, now);
}
