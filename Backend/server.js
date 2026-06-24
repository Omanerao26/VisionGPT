import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import cors from "cors";
import chatRoutes from "./routes/chat.js";

const app = express();
const port = 8080;

app.use(express.json());

app.use(cors());

app.use("/api", chatRoutes)

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    connectDB();
});

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MongoDB_URL);
        console.log("Connected to MongoDB");
    }catch(err){
        console.log("Failed to connect to MongoBD",err);
    }
}