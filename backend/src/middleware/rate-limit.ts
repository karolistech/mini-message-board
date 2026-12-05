import type { RequestHandler } from "express";

const requests = new Map<string, number>();

export const rateLimit: RequestHandler = (req, res, next) => {
  const ip = req.ip ?? "unknown";
  const count = requests.get(ip) ?? 0;

  if (count >= 5) {
    return res.status(429).json({ error: "Rate limit exceeded." });
  }

  requests.set(ip, count + 1);

  if (count === 0) {
    setTimeout(() => requests.delete(ip), 60_000);
  }

  next();
};
