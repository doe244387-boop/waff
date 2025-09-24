import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Proxy to external API to avoid browser CORS and localhost issues
  app.use("/api/proxy", async (req, res) => {
    try {
      const targetBase =
        process.env.TARGET_API_BASE || process.env.VITE_API_BASE_URL || "";
      if (!targetBase) {
        res.status(500).json({ error: "TARGET_API_BASE not set" });
        return;
      }
      const suffix = req.originalUrl.replace(/^\/api\/proxy/, "");
      const url = targetBase + suffix;

      const headers: Record<string, string> = {};
      const allow = [
        "accept",
        "content-type",
        "x-api-key",
        "x-api-secret",
        "x-forwarded-for",
        "authorization",
      ];
      for (const [k, v] of Object.entries(req.headers)) {
        if (allow.includes(k.toLowerCase()) && typeof v === "string")
          headers[k] = v;
      }

      const method = req.method;
      const body = ["GET", "HEAD"].includes(method)
        ? undefined
        : JSON.stringify(req.body);

      const upstream = await fetch(url, { method, headers, body });
      const contentType = upstream.headers.get("content-type") || "";
      const text = await upstream.text();
      if (contentType) res.setHeader("content-type", contentType);
      res.status(upstream.status).send(text);
    } catch (e: any) {
      res.status(502).json({ error: e?.message || "Upstream error" });
    }
  });

  return app;
}
