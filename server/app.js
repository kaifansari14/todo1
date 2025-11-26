import express from "express";
import dotenv from "dotenv";
import fs from "fs/promises";
import userRouter from "./controllers/user/index.js";
dotenv.config();

const app = express();
app.use(express.json())

const PORT = process.env.PORT;

app.get("/", (req,res) => {
    try {
        let a = 10
        console.log(a);
        res.status(200).json({ msg:"server is runing"}) 
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})

app.use("/users", userRouter);

app.listen(PORT, () => {
    console.log(`SERVER IS LIVE ON http://localhost:${PORT}`);
})