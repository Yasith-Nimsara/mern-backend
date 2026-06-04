import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken"
import productRouter from "./routes/productRouter.js";

const app = express()

app.use(express.json())

app.use(
    (req, res, next)=>{
        let token = req.header("authorization")

        if(token != null){
            token = token.replace("Bearer ", "")
            jwt.verify(token, "jwt.secret",
                (err, decoded)=>{
                    if(decoded == null){
                        res.json(
                            {
                                "message" : "Invalid token. Please login again"
                            }
                        )
                        return
                    }else{
                        req.user = decoded
                    }
                }
            )
        }
        next()
    }
)

const connectionString = "mongodb://admin:321@ac-8ag2j3s-shard-00-00.ktqjhut.mongodb.net:27017,ac-8ag2j3s-shard-00-01.ktqjhut.mongodb.net:27017,ac-8ag2j3s-shard-00-02.ktqjhut.mongodb.net:27017/?ssl=true&replicaSet=atlas-7xlbfm-shard-0&authSource=admin&appName=Cluster0"

mongoose.connect(connectionString).then(
    ()=>{
        console.log("Database connected successfully");
    }
).catch(
    (err)=>{
        console.error("Database connection error:", err.message);
    }
)

app.use("/users", userRouter)
app.use("/products", productRouter)

app.listen(5000, 
    ()=>{
        console.log("server is running on port 5000")
    }
)