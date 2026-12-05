import { Router } from "express";

import { getMessages } from "#/database/messages.ts";

export const router = Router();

router.get("/", async (_req, res) => {
  const messages = await getMessages();

  res.json(messages);
});
