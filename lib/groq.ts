import Groq from "groq-sdk";

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const MAIN_MODEL = "llama-3.3-70b-versatile";
export const FAST_MODEL = "llama-3.1-8b-instant";

export async function chat(
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>,
  opts: { model?: string; temperature?: number; max_tokens?: number; json?: boolean } = {}
) {
  const response = await groq.chat.completions.create({
    model: opts.model ?? MAIN_MODEL,
    messages,
    temperature: opts.temperature ?? 0.4,
    max_tokens: opts.max_tokens ?? 2048,
    ...(opts.json ? { response_format: { type: "json_object" } } : {}),
  });
  return response.choices[0].message.content ?? "";
}

export async function* streamChat(
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>,
  opts: { model?: string; temperature?: number; max_tokens?: number } = {}
) {
  const stream = await groq.chat.completions.create({
    model: opts.model ?? MAIN_MODEL,
    messages,
    temperature: opts.temperature ?? 0.5,
    max_tokens: opts.max_tokens ?? 1024,
    stream: true,
  });
  for await (const chunk of stream) {
    yield chunk.choices[0]?.delta?.content ?? "";
  }
}
