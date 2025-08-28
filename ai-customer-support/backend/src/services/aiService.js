import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const getAIResponse = async (query, context) => {
  try {
    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are a helpful support assistant." },
          { role: "user", content: query },
          { role: "system", content: `Context: ${context}` }
        ]
      },
      {
        headers: {
  "Authorization": `Bearer ${process.env.REACT_APP_OPENAI_KEY}`,
  "Content-Type": "application/json"
}
      }
    );
    return res.data.choices[0].message.content;
  } catch (err) {
    console.error(err);
    return "Sorry, I couldn’t fetch a response.";
  }
};
