import pino from "pino";
import env from "../config/env.js";




const isDev = env.nodeEnv !== "production";

const loggerOptions = {
    level: env.logLevel || (isDev ? "debug" : "info"),
    ...(isDev
        ? {
              transport: {
                  target: "pino-pretty",
                  options: {
                      colorize: true,
                      translateTime: "yyyy-mm-dd HH:MM:ss",
                      ignore: "pid,hostname",
                  },
              },
          }
        : {}),
};

const logger = pino(loggerOptions);

export default logger;