import Groq from "groq-sdk";
import { SYSTEM_INSTRUCTION } from "../types";

const client = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

const systemMsg = { role: "system" as const, content: SYSTEM_INSTRUCTION };

export async function sendMessageToGroq(userMessage: string) {
  const chat = await client.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      systemMsg,
      { role: "user", content: userMessage },
    ],
  });

  return chat.choices[0]?.message?.content ?? "";
}