import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";

const router = express.Router();

// test

router.post("/test", async (req, res) => {
    try {
        const thread = new Thread({
            threadId: "123asvdddd",
            title: "Test Thread"
        });
        const response = await thread.save();
        res.send(response);
    }
    catch (err) {
        console.error(err);
        res.status(500).json("Failed to save thread in DB")
    }
});

router.get("/thread", async (req, res) => {
    try {
        const threads = await Thread.find().sort({ updatedAt: -1 });
        res.json(threads);
    }
    catch (err) {
        console.log(err);
        res.status(500).json("Failed to fetch thread from DB");
    }
});

router.get("/thread/:threadId" , async (req, res) => {
    const {threadId} = req.params;

    try {
        const thread = await Thread.findOne({threadId});
        if(!thread){
            return res.status(404).json("thread not found");
        }
        res.json(thread.messages);
    }catch(err){
        console.log(err);
        res.status(500).json("Failed to fetch chats!!");
    }
});

router.delete("/thread/:threadId", async (req, res) => {
    const {threadId} = req.params;

    try{
        const DeletedThread = await Thread.findOneAndDelete({threadId});
        if(!DeletedThread){
            return res.status(404).json("thread not found");
        }
        res.json("Thread deleted successfully");

    }catch(err){
        console.log(err);
        res.status(500).json("Failed to delete thread!!");
    }
});

router.post("/chat", async (req, res) => {
    console.log("BODY RECEIVED:", req.body);
    const {threadId, message} = req.body;
    console.log("Headers:", req.headers);
    console.log("Body:", req.body);

    if(!threadId || !message){
        return res.status(400).json("missing required fileds");
    }

    try{
        let thread = await Thread.findOne({threadId});

        if(!thread){
            thread = new Thread({
                threadId,
                title: message,
                messages: [{
                    role:"user",
                    content: message
                }],
            });
        }else{
            thread.messages.push({
                role:"user",
                content:message
            });
        }

        const assitantReply = await getOpenAIAPIResponse(thread.messages);
        thread.messages.push({
            role:"assistant",
            content: assitantReply
        });

        thread.updatedAt = new Date();

        await thread.save();
        res.json({reply: assitantReply});
    }
    catch(err){
        console.log(err);
        res.status(500).json("Failed to save message in DB");
    }

    
});



export default router;