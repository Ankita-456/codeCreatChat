import { AppDataSource } from "../../config/db";
import {Chat} from "./chat.model";
import { firestore } from "../../config/firebase";
import { arrayUnion } from "firebase/firestore";

export class ChatService {  
    static async createChat(userAId: string, userBId: string): Promise<Chat> {
        const chatRepository = AppDataSource.getRepository(Chat);
        const existingChat = await chatRepository.findOne({
            where: [
                { userAId, userBId },
                { userAId: userBId, userBId: userAId }
            ]
        });
        if (existingChat) {
            return existingChat;
        }   
        const newChat = chatRepository.create({ userAId, userBId });
        await chatRepository.save(newChat);
        return newChat;
    }

    static async sendMessage(chatId: string, senderId: string, text: string) {
        const message = firestore.collection('messages').doc(chatId).collection('messages');
        const doc = await message.add({
            senderId,
            text,
            createdAt: Date.now(),
            readBy: []
        });
        return doc.id;
    }


static async getMessages(chatId: string, limit: number = 50) {
    const snapshot = await firestore.collection('chats').doc(chatId).collection('messages')
    .orderBy('createdAt', 'desc')
    .limit(limit)
    .get();

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

static async updateLastSeen(chatId: string, userId: string, messageId: string) {
    await firestore.collection('chats').doc(`${chatId}_${userId}`).set({
        chatId,
        userId,
        messageId,
        updatedAt: Date.now()
    });
}
static async markMessageRead(chatId: string, userId: string, messageId: string) {
    const messageRef = firestore.collection('chats').doc(chatId).collection('messages').doc(messageId);
    await messageRef.update({
        readBy: arrayUnion(userId)
    }); 
}
}