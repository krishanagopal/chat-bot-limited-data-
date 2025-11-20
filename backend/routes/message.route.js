
import express from 'express';

const router=express.Router();
import { Message } from '../controller/message.js';

router.post('/message',Message);

export default router;
