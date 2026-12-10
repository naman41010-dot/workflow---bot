export default {
  name: 'console',
  async send({ to, text }) {
    console.log(`[outgoing -> ${to}] ${text}`);
    return { provider: 'console', delivered: true };
  },
};
