import express from "express";

import { errorHandler } from "#/middleware/error-handler.ts";

import { router } from "#/routes/messages.ts";

export const app = express();

app.use(express.json());

app.use("/api/messages", router);

app.use(errorHandler);
