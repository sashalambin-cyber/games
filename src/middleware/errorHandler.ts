import { Request, Response, NextFunction } from "express";
import logger from "../utils/logger";

export default function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  logger.error({ err }, "Unhandled error");
  const status = err.statusCode || 500;
  res.status(status).json({ error: err.message || "Internal Server Error" });
}
