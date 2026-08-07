import express, { type Express } from "express";
import cors from "cors";
import { BookmarkStore, type NewBookmark } from "./store.js";

const URL_PATTERN = /^https?:\/\/.+/i;

function isValidPayload(body: unknown): body is NewBookmark {
  if (typeof body !== "object" || body === null) return false;
  const { title, url } = body as Record<string, unknown>;
  return (
    typeof title === "string" &&
    title.trim().length > 0 &&
    typeof url === "string" &&
    URL_PATTERN.test(url.trim())
  );
}

export function createApp(store: BookmarkStore = new BookmarkStore()): Express {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "bao-web", time: new Date().toISOString() });
  });

  app.get("/api/bookmarks", (_req, res) => {
    res.json(store.list());
  });

  app.post("/api/bookmarks", (req, res) => {
    if (!isValidPayload(req.body)) {
      res.status(400).json({
        error: "A non-empty title and a valid http(s) url are required.",
      });
      return;
    }
    const created = store.add(req.body);
    res.status(201).json(created);
  });

  app.delete("/api/bookmarks/:id", (req, res) => {
    const removed = store.remove(req.params.id);
    res.status(removed ? 204 : 404).end();
  });

  return app;
}
