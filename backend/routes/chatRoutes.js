import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { sendMessage, getHistory, clearHistory } from '../controllers/chatController.js';
const router = express.Router();

router.post('/send-message', protect, sendMessage);
router.get('/get-history', protect, getHistory);
router.delete('/clear-history', protect, clearHistory);

export default router;
