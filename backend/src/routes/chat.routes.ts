import { Router } from 'express';
import { createChat, getChats, sendMessage } from '../controllers/chat.controller';

const router = Router();

router.get('/', getChats);
router.post('/', createChat);
router.post('/message', sendMessage);

export default router;
