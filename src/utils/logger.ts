import pino from "pino";

const level = process.env.LOG_LEVEL || (process.env.NODE_ENV === "test" ? "silent" : "info");
const pretty = process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test";

const logger = pino(
  pretty
    ? {
        transport: { target: "pino-pretty", options: { colorize: true } },
        level,
      }
    : { level }
);

export default logger;
