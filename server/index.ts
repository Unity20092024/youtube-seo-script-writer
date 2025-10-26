import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, env: process.env.NODE_ENV || "development" });
});

 // Routes
import generateRouter from "./routes/generate";
import chatRouter from "./routes/chat";
import semrushRouter from "./routes/semrush";

app.use("/api/generate", generateRouter);
app.use("/api/chat", chatRouter);
app.use("/api/semrush", semrushRouter);

// Start server
const PORT = Number(process.env.PORT) || 8787;
app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});
