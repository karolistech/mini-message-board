import { Router } from "express";

import { createMessage, getMessages } from "#/database/messages.ts";

import { rateLimit } from "#/middleware/rate-limit.ts";

export const router = Router();

const clean = (value: unknown) => typeof value === "string" ? value.trim() : value;

router.get("/", async (_req, res) => {
  const messages = await getMessages();

  res.json(messages);
});

router.post("/", rateLimit, async (req, res) => {
  const username = clean(req.body?.username);
  const text = clean(req.body?.text);

  if (typeof username !== "string" || typeof text !== "string") {
    return res.status(400).json({ error: "Username and text must be of type string" });
  }

  if (username.length === 0 || username.length > 20) {
    return res.status(400).json({ error: "Username must be between 1 and 20 characters" });
  }

  if (text.length === 0 || text.length > 200) {
    return res.status(400).json({ error: "Text must be between 1 and 200 characters" });
  }

  const message = await createMessage(username, text);

  res.status(201).json(message);
});
