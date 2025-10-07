import Chat from '../models/Chat.js';
import dotenv from "dotenv";
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set in environment variables.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });

export const models = async (req, res) => {
  try {
    const result = await genAI.listModels();
    const models = result.models;
    console.log(models);
    res.json({ models });
  } catch (error) {
    console.error('Error listing models:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};


export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ message: 'Message is required.' });
    }
    const userId = req.user._id;

    const chatDoc = await Chat.findOne({ userId });

    // Prepare history for Gemini from existing messages
    const history = chatDoc ? chatDoc.messages.map(m => ({
      role: m.role === 'bot' ? 'model' : 'user',
      parts: [{ text: m.content }]
    })) : [];

    const chatSession = model.startChat({
      history,
      generationConfig: {
        maxOutputTokens: 2000,
      },
      safetySettings: [
        { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
        { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
      ]
    });

    // Send the new message
    const result = await chatSession.sendMessage(message);
    const botResponse = result.response.text();

    const userMessage = { role: 'user', content: message };
    const modelMessage = { role: 'bot', content: botResponse };

    // Find and update chat, or create if it doesn't exist
    const updatedChat = await Chat.findOneAndUpdate(
      { userId },
      { $push: { messages: { $each: [userMessage, modelMessage] } } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.json({ messages: updatedChat.messages });
  } catch (error) {
    console.error('Error in sendMessage:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const getHistory = async (req, res) => {
  try {
    const chat = await Chat.findOne({ userId: req.user._id });
    res.json(chat ? chat.messages : []);
  } catch (error) {
    console.error('Error in getHistory:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const clearHistory = async (req, res) => {
  try {
    await Chat.findOneAndDelete({ userId: req.user._id });
    res.json({ message: 'Chat history cleared' });
  } catch (error) {
    console.error('Error in clearHistory:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
