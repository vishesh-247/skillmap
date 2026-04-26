import Groq from "groq-sdk";

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const MAIN_MODEL = "llama-3.3-70b-versatile";
export const FAST_MODEL = "llama-3.1-8b-instant";

// Extract JSON from a response even if the model adds reasoning text around it
export function extractJSON(text: string): string {
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first === -1 || last === -1) throw new Error("No JSON object found in response");
  return text.slice(first, last + 1);
}

// Sleep helper
function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function chat(
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>,
  opts: { model?: string; temperature?: number; max_tokens?: number; json?: boolean } = {},
  retries = 3
): Promise<string> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await groq.chat.completions.create({
        model: opts.model ?? MAIN_MODEL,
        messages,
        temperature: opts.temperature ?? 0.4,
        max_tokens: opts.max_tokens ?? 2048,
      });

      const usage = response.usage;
      console.log(`[tokens] prompt=${usage?.prompt_tokens} completion=${usage?.completion_tokens} total=${usage?.total_tokens}`);

      const content = response.choices[0].message.content ?? "";
      return opts.json ? extractJSON(content) : content;
    } catch (err: unknown) {
      const error = err as { status?: number; headers?: Record<string, string>; message?: string };
      const isRateLimit = error?.status === 429;
      const isLastAttempt = attempt === retries;

      if (isRateLimit && !isLastAttempt) {
        // Respect retry-after header, default to 15s
        const retryAfter = parseInt(error?.headers?.["retry-after"] ?? "15");
        console.warn(`[groq] Rate limited. Retrying in ${retryAfter}s... (attempt ${attempt + 1}/${retries})`);
        await sleep(retryAfter * 1000);
        continue;
      }

      // Non-retryable error or max retries hit
      throw err;
    }
  }
  throw new Error("Max retries exceeded");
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
