import express from "express";

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/api", (_req, res) => {
    res.json({ ok: true, msg: "API up 🚀" });
  });

  return app;
}
