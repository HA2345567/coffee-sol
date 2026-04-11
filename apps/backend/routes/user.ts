import express from "express";
import cors from "cors";
import {prismaClient} from "db/index";
import {CreateUserSchema, SigninSchema} from "common/input"

import jwt from "jsonwebtoken"
import {  JWT_SECRET } from "../config";
import { adminAuthMiddleware, authMiddleware } from "../middleware";
import { PrismaClient } from "../../../packages/db/generated/prisma/client";


export const userRouter = express();
userRouter.use(cors());
userRouter.use(express.json());


const prisma = new PrismaClient();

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
    }, JWT_SECRET);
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

userRouter.get('/calender/:courseId',authMiddleware, async(req,res)=>{
    const courseId = req.params.courseId as string;
    const course = await prismaClient.course.findFirst({
        where:{
           id: courseId,
        }
    })

    const purchase = await prismaClient.purchases.findFirst({
        where:{
            userId: req.userId,
            courseId:courseId,
        }
    })

    if(!purchase){
        res.status(411).json({
            message: "You dont have accesss to the course"
        })
        return

    }
    if(!course){
        res.status(411).json({
            message:"Course with id not found"
        })
        return 
    }
    res.json({
        id: courseId,
        calenderId: course.calenderNotionid


    });
    
})
