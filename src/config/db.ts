import "reflect-metadata";
import { DataSource } from "typeorm";
// import {chat}

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "password",
    database: "chatDb",
    // entities: [Chat],
    synchronize: true,

});