import express from "express";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const client = new PrismaClient({
    adapter: new PrismaPg({
        connectionString: process.env.DATABASE_URL!,
    }),
});

const app = express();

app.get("/users", async (req, res) => {
    const users = await client.user.findMany();
    res.json({
        users
    })

})
app.get("/todos/:id", async (req, res) => {
    const id = req.params.id;

    const user = await client.user.findFirst({
        where:{
            id: parseInt(id)
        },
        select:{
            todos: true,
            username: true,
            password: true,
        }
    });
    res.json({
        user
    })
})


app.listen(3000);


async function getUser() {
    const user = await client.user.findFirst({
        where: {
           id: 1
        },
        include:{
            todos: true
        }
        
    });
    console.log(user);
}
getUser();



