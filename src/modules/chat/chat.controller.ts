import {Request, Response,NextFunction} from "express";

import { ChatService } from "./chat.service";
export class ChatController {
    static async createChat(req: Request, res: Response, next: NextFunction) {
        try {
            const { userAId, userBId } = req.body as { userAId: string; userBId: string };
            const chatId = await ChatService.createChat(userAId, userBId);
            return res.status(200).json({ chatId });
        } catch (error) {
            return res.status(500).json({error: "Internal Server Error"});
        }
    }

    static async sendMessage(req: Request, res: Response, next: NextFunction) {
        try{
           const {chatId} = req.params;
           const {senderId, text} = req.body;
           const messageId = await ChatService.sendMessage(chatId, senderId, text);
                return  res.status(200).json({Success:true, messageId});
        }catch(error){
            return res.status(500).json({error: "Internal Server Error"});
        }
}
    static async getMessages(req: Request, res: Response, next: NextFunction) {
        try{
            const {chatId} = req.params;
            const limit = parseInt(req.query.limit as string) || 50;
            const messages = await ChatService.getMessages(chatId, limit);
            return res.status(200).json({messages});
        }catch(error){
            return res.status(500).json({error: "Internal Server Error"});
        }
}
static async markRead(req: Request, res: Response, next: NextFunction) {
    try{
        const {chatId, messageId} = req.params;    
        const {userId} = req.body;
        await ChatService.markMessageRead(chatId, userId, messageId);
        return res.status(200).json({Success:true});
    }catch(error){
        return res.status(500).json({error: "Internal Server Error"});
    }       

}
static async lastSenn(req: Request, res: Response, next: NextFunction) {
    try{
        const {chatId} = req.params;    
        const {userId, messageId} = req.body;
        await ChatService.updateLastSeen(chatId, userId, messageId);
        return res.status(200).json({Success:true});
    }catch(error){
        return res.status(500).json({error: "Internal Server Error"});
    }
}
}