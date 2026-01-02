import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("chats")
export class Chat {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    userAId!: string;

    @Column()
    userBId!: string;

    @CreateDateColumn()
    createdAt!: Date;
}