import { AppDataSource } from "../../config/db";
import { User } from "./user.model";

const userRepo = AppDataSource.getRepository(User);
export class UserService {
    static async createUser(name: string, email: string, avtar?: string): Promise<User> {
        const existingUser = await userRepo.findOne({ where: { email } });
        if (existingUser) {
            throw new Error("User with this email already exists");
        }
        const newUser = userRepo.create({ name, email, avtar });
        await userRepo.save(newUser);
        return newUser;
    }

    static async getUserById(userId: string){
        try{
        return await userRepo.findOneBy({ id: userId});
        }catch(error){
            throw new Error("User not found");
        }   
    }   

    static async listUSers(userId:string,data:Partial<User>){
        try{
            await userRepo.update(userId, data);
            return await userRepo.findOneBy({id:userId});
        }catch(error){
            throw new Error("Unable to update user");
        }
    }

    static async updateUser(userId: string, data: Partial<User>): Promise<User> {
        try {
            await userRepo.update(userId, data);
            const user = await userRepo.findOneBy({ id: userId });
            if (!user) {
                throw new Error("User not found");
            }
            return user;      
        }catch (error) {
            throw new Error("Unable to update user");
        }   
    }

    static async deleteUser(userId: string): Promise<void> {
        try {
            await userRepo.delete(userId);
        } catch (error) {
            throw new Error("Unable to delete user");
        }   
    }

}