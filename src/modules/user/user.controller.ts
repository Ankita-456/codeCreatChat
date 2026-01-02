import {Request, Response} from 'express';
import { UserService } from './user.service';

export class UserController {
    static async createUser(req: Request, res: Response) {
        try {
            const { name, email } = req.body;       
            const user = await UserService.createUser(name, email);
            return res.status(201).json(user);
        } catch (error) {
            return res.status(500).json({message:"Internal server error"});
        }   
    }
    static async getById(req: Request, res: Response) {
        try {
            const { userId } = req.params;
            const user = await UserService.getUserById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            return res.status(200).json(user);
        } catch (error) {
            return res.status(500).json({message:"Internal server error"});
        }
    }
    static async updateUser(req: Request, res: Response) {
        try {
            const { userId } = req.params;  
            const user = await UserService.updateUser(userId, req.body);
            return res.status(200).json(user);
        }   
        catch (error) {
            return res.status(500).json({message:"Internal server error"});
        }   
    }
    static async listUsers(req: Request, res: Response) {
        try {
            const { userId } = req.params;  
            const user = await UserService.listUSers(userId, req.body);
            return res.status(200).json(user);
        }
        catch (error) {
            return res.status(500).json({message:"Internal server error"});
        }
    }
    static async deleteUser(req: Request, res: Response) {
        try {
            const { userId } = req.params;  
            await UserService.deleteUser(userId);
            return res.status(200).json({ message: "User deleted successfully" });
        }   
        catch (error) {
            return res.status(500).json({message:"Internal server error"});
        }
}
}