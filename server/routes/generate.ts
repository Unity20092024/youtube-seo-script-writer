import { Router, Request, Response } from "express";

const router = Router();

type GenerateBody = {
  prompt?: string;
};

/**
 * Streams AI text tokens back to the client via Server-Sent Events (SSE).
 * Model selection:
 *  - If client header "x-used-free" is "true" -> use cheap paid model (mistralai/mixtral-8x7b-instruct)
 *  - If header missing/false -> use free model (google/gemini-2.0-flash:free)
 *
 * Client expects SSE lines in the format:
 *   data: <partial text>\n\n
 * and a final:
 *   data: [DONE]\n\n
 */
router.post("/", async (req: Request<{}, {}, GenerateBody>, res: Response) => {
  try {
    const { prompt } = req.body || {};
    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "Missing prompt" });
    }

    const usedFreeHeader = (req.header("x-used-free") || "").toLowerCase() === "true";
    const model = usedFreeHeader
      ? "mistralai/mixtral-8x7b-instruct"
      : "google/gemini-2.0-flash:free";

    const OPENROUTER_KEY = process.env.OPENROUTER_KEY;
    if (!OPENROUTER_KEY) {
      return res.status(500).json({ error: "Missing OPENROUTER_KEY in environment" });
    }

    // Set SSE headers
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    });

    // Kick off OpenRouter streaming request
    const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_KEY}`,
        "Content-Type": "application/json",
        // Optional but recommended by OpenRouter (helps with routing & limits attribution)
        "HTTP-Referer": "http://localhost", // replace with your production domain if available
        "X-Title": "SEO Script AI",
      } as Record<string, string>,
      body: JSON.stringify({
        model,
        stream: true,
        messages: [
          { role: "system", content: "You are an expert YouTube SEO writer." },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!upstream.ok || !upstream.body) {
      res.write(`data: ${JSON.stringify({ error: "Upstream error" })}\n\n`);
      res.write("data: [DONE]\n\n");
      return res.end();
    }

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";

    const flushToken = (text: string) => {
      // Emit raw text token to client as SSE
      res.write(`data: ${text}\n\n`);
    };

    // Read and parse OpenRouter SSE
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      // Split on standard SSE delimiter
      const events = buffer.split("\n\n");
      buffer = events.pop() || "";

      for (const evt of events) {
        const line = evt.trim();
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload) continue;

        if (payload === "[DONE]") {
          res.write("data: [DONE]\n\n");
          res.end();
          return;
        }

        // Try to parse JSON chunk & extract token
        try {
          const json = JSON.parse(payload);
          // OpenAI-style: choices[0].delta.content || choices[0].message?.content
          const choice = json?.choices?.[0];
          const deltaText =
            choice?.delta?.content ??
            choice?.message?.content ??
            ""; // Some providers differ

          if (deltaText) {
            flushToken(deltaText);
          }
        } catch {
          // Non-JSON data; forward as-is
          flushToken(payload);
        }
      }
    }

    // End of stream
    res.write("data: [DONE]\n\n");
    res.end();
  } catch (err: any) {
    try {
      res.write(`data: ${JSON.stringify({ error: err?.message || "Unknown error" })}\n\n`);
      res.write("data: [DONE]\n\n");
      res.end();
    } catch {
      // If headers weren't sent yet
      res.status(500).json({ error: "Unhandled server error" });
    }
  }
});

export default router;
