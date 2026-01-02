import "reflect-metadata"
import express, { Application } from 'express';
import userRouter from './modules/user/user.routes';
import chatRouter from './modules/chat/chat.routes';
const app: Application = express();

app.use(express.json());

app.use("/user", userRouter);
app.use("/chat", chatRouter);

export default app;