import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const client = new PrismaClient({
    adapter: new PrismaPg({
        connectionString: process.env.DATABASE_URL!,
    }),
});

async function getUser() {
    const user = await client.user.findFirst({
        where: {
           id: 63
        },
        include:{
            todos: true
        }
        
    });
    console.log(user);
}
getUser();



