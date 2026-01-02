import {Router} from 'express';
import { UserController } from './user.controller';

const userRouter = Router();
userRouter.post('/create', UserController.createUser);
userRouter.get('/:userId', UserController.getById);
userRouter.put('/:userId', UserController.updateUser);
userRouter.delete('/:userId', UserController.deleteUser);   
export default userRouter;
