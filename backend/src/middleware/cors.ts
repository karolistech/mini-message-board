import type { RequestHandler } from "express";

export const cors: RequestHandler = (req, res, next) => {
  const origin = process.env.CORS_ORIGIN;

  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
};
