import { Router } from 'express';
import { processMessage } from '../workflow/processMessage.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { sender, message, timestamp } = req.body ?? {};

    if (!sender || typeof sender !== 'string') {
      return res.status(400).json({ error: '"sender" is required and must be a string' });
    }

    const result = await processMessage({
      sender,
      message: typeof message === 'string' ? message : '',
      timestamp: timestamp ? new Date(timestamp) : new Date(),
    });

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
