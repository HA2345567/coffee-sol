
import express from "express";
import cors from "cors";
import { userRouter } from "./routes/user";
import { adminRouter } from "./routes/admin";



const app = express();

app.use(cors());
app.use(express.json());

app.use("/user",userRouter);
app.use("/course",adminRouter);


app.listen(3000,()=>{
    console.log("server is running on port 3000");
})
