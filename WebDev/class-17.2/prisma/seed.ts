import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const client = new PrismaClient({
    adapter: new PrismaPg({
        connectionString: process.env.DATABASE_URL!,
    }),
});


async function createDummyUsers(){
    await client.user.create({
        data: {
            username: "raja548",
            age:21,
            password: "123123",
            city: "Patna",
            todos: {
                create : {
                    description: "Go to gym",
                    title: " Gym",
                    done: false
                }
            }
        }
    });
}

createDummyUsers()