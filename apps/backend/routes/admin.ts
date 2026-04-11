import express from "express";
import cors from "cors";
import {prismaClient} from "db/index";
import {CreateUserSchema, SigninSchema} from "common/input"
import axios from "axios"
import { TSSCli } from "tss-lib"

import jwt from "jsonwebtoken"
import { ADMIN_JWT_SECRET, JWT_SECRET } from "../config";
import { adminAuthMiddleware } from "../middleware";
import { PrismaClient } from "../../../packages/db/generated/prisma/client";
export const userRouter = express();
userRouter.use(cors());
userRouter.use(express.json());
const prisma = new PrismaClient();
const cli = new TSSCli("mainnet-beta");


export const adminRouter = express();

const MPC_SERVERS=[
    "http://localhost:3001",
    "http://localhost:3002",
    "http://localhost:3003",

];
userRouter.post("/signin", async (req, res) => {
    const { success, data } = SigninSchema.safeParse(req.body)
    if (!success) {
        res.status(403).json({
            message: "Incorrect credentials"
        })
        return;
    }
    try{
         const email = data?.email;
    const password = data?.password;
     
    const user = await prismaClient.user.findFirst({
        where: {
            email,
        }
    });

    if (!user) {
        res.status(403).json({
            message: "User not found"
        })
        return;
    }
    if (user.password !== password) {
        res.status(403).json({
            message: "Incorrect Credentials"
        })
        return;
    }
    const token = jwt.sign({
        userId: user.id
    }, ADMIN_JWT_SECRET);
    res.json({
        token
    })
        
    }catch(e){
        console.error("signin failed", e);
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
   
})

adminRouter.post("/create-user",adminAuthMiddleware,async(req,res)=>{
    const {success, data} = CreateUserSchema.safeParse(req.body);
    if(!success){
        res.status(403).json({
            message:"Incorrect Creadentials"
        })
        return;
    }
    const user = await prisma.user.create({
        data:{
            email: data.email,
            password:data.password,
            phone: data.phone,
            role:"USER"
        }
    })

    const responses = await Promise.all(MPC_SERVERS.map(async(server)=>{
        const response = await axios.post(`${server}/create-user`,{
            userId: user.id
        })
        return response.data;
    }))

    const aggregatedPublicKey = cli.aggregateKeys(
        responses.map((r) => r.publicKey)
    )

    res.json({
        message: "User Created",
        user
    })
})

