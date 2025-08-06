import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();


// 🔐 Replace with your actual API key
const genAI = new GoogleGenerativeAI("GEMINI_API_KEY");

export const handleChat = async (req, res) => {
  const userMessage = req.body.message;
  console.log("📥 Received message from frontend:", userMessage);

  try {
   // const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });


    const result = await model.generateContent(userMessage);
    const response = result.response.text().trim();

    console.log("🤖 Gemini Response:", response);

    res.json({ reply: response });
  } catch (err) {
    console.error("❌ Gemini error:", err.message);
    res.status(500).json({ error: "Error communicating with Gemini API" });
  }
};