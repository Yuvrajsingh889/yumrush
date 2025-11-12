// ─── FILE: packages/api/src/index.ts ───────────────────────────────────────────
// Minimal Express backend for YumRush
// Endpoints:
//   GET  /api/restaurants     -> sample restaurants
//   POST /api/chat            -> forwards to Google's Gemini REST API
// ──────────────────────────────────────────────────────────────────────────────
import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// Sample in-memory restaurants
const restaurants = [
  { id: 'r1', name: 'Spice Garden', city: 'Bangalore', cuisines: ['Indian'] },
  { id: 'r2', name: 'Wok Express', city: 'Bangalore', cuisines: ['Chinese'] },
  { id: 'r3', name: 'Pizza Palace', city: 'Bangalore', cuisines: ['Italian'] },
];

app.get("/api/restaurants", (req, res) => {
  res.json({ restaurants });
});

// Chat endpoint - forwards to Google Gemini REST API (generateContent)
app.post("/api/chat", async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    if (!message) return res.status(400).json({ error: "message required" });

    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) return res.status(500).json({ error: "API key not configured" });

    // Build request body following Google's examples (generateContent)
    const body = {
      contents: [
        {
          role: "user",
          parts: [{ text: message }]
        }
      ]
    };

    const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
    const resp = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(body),
    });

    if (!resp.ok) {
      const text = await resp.text();
      return res.status(resp.status).json({ error: "Upstream API error", details: text });
    }

    const data = await resp.json();

    // Attempt to extract text reply from typical Gemini response shape
    let reply = "";
    if (data?.contents && Array.isArray(data.contents)) {
      // traverse parts
      for (const c of data.contents) {
        if (c?.parts && Array.isArray(c.parts)) {
          for (const p of c.parts) {
            if (p?.text) reply += p.text;
          }
        }
      }
    } else if (data?.candidates && Array.isArray(data.candidates)) {
      // alternate shape
      reply = data.candidates.map((c:any)=>c.output?.[0]?.content?.[0]?.text || "").join("\n");
    } else {
      reply = JSON.stringify(data);
    }

    res.json({ reply, raw: data });
  } catch (err:any) {
    console.error("Chat error:", err);
    res.status(500).json({ error: "chat failed", details: String(err) });
  }
});

// Health
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`🍽️  YumRush API running on http://localhost:${PORT}`);
});
// ─── END OF FILE ───────────────────────────────────────────────────────────────
