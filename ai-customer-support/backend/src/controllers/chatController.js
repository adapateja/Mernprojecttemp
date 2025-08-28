import Chat from "../models/Chat.js";
import FAQ from "../models/FAQ.js";
import { getAIResponse } from "../services/aiService.js";

export const sendMessage = async (req, res) => {
  const { user, message } = req.body;
  try {
    const faqs = await FAQ.find({});
    const context = faqs.map(f => `${f.question}: ${f.answer}`).join("\n");

    const response = await getAIResponse(message, context);

    const chat = new Chat({ user, message, response });
    await chat.save();

    res.json(chat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
