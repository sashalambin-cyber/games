import express from "express";
import cors from "cors";
import helmet from "helmet";
import YAML from "yamljs";
import swaggerUi from "swagger-ui-express";
import { join } from "path";

import usersRouter from "./routes/users";
import errorHandler from "./middleware/errorHandler";
import requestLogger from "./middleware/requestLogger";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Health
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

// API routes
app.use("/users", usersRouter);

// Swagger
const openapiPath = join(__dirname, "..", "openapi.yaml");
const swaggerSpec = YAML.load(openapiPath);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Error handler
app.use(errorHandler);

export default app;
