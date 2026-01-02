import {Router} from 'express';
import { ChatController } from './chat.controller';

const chatRouter = Router();

chatRouter.post('/create', ChatController.createChat);  
chatRouter.post('/:chatId/message', ChatController.sendMessage);
chatRouter.get('/:chatId/messages', ChatController.getMessages);
chatRouter.post('/:chatId/mark-read/:messageId', ChatController.markRead);
chatRouter.post('/:chatId/last-seen', ChatController.lastSenn);

export default chatRouter;