import {Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, CreateDateColumn, CreateDateColumn as CreatedDateColumn} from "typeorm";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    name!: string;

    @Column({ unique: true })
    email!: string;  

    @Column({nullable:true})
    avtar?: string;

    @CreatedDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}