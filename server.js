import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { askGemini } from "./chatbot.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 8000;

app.post("/chat", async (req, res) => {
  
  try {
    
    const { messages } = req.body;
    const reply = await askGemini(messages)
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
