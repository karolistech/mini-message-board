import express from "express";

import { errorHandler } from "#/middleware/error-handler.ts";

export const app = express();

app.use(express.json());

app.use(errorHandler);
