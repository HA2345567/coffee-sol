
import express from "express";
import cors from "cors";
import {prismaClient} from "db/index";
import { authMiddleware } from "./middleware";
import {SigninSchema} from "common/input"

import jwt from "jsonwebtoken"
import { JWT_SECRET } from "./config";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ message: "Server is running" })
})

app.post("/signin", async (req, res) => {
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


app.get('/calender/:courseId',authMiddleware, async(req,res)=>{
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







app.listen(3000,()=>{
    console.log("server is running on port 3000");
})
