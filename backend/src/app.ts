import express from "express";

import { cors } from "#/middleware/cors.ts";
import { errorHandler } from "#/middleware/error-handler.ts";

import { router } from "#/routes/messages.ts";

export const app = express();

app.set("trust proxy", 1);

app.use(express.json());

app.use("/api", cors);
app.use("/api/messages", router);

app.use(errorHandler);
