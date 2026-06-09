import express from 'express';
import { sendMessage, getAllMessages } from '../controllers/messageController.ts';
import { isAdminAuthenticated } from '../lib/middleware/auth.ts';

const router = express.Router();

router.post("/send", sendMessage);
router.get("/getall", isAdminAuthenticated, getAllMessages);

export default router;
