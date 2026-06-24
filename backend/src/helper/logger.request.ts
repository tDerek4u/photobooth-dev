import pinoHttpImport from "pino-http";
import { type Request, type Response } from "express";
import  logger  from "./logger.pino.js";

const pinoHttp = (pinoHttpImport as any).default ?? pinoHttpImport;

 const requestLogger = pinoHttp({
  logger,
  customLogLevel: (req: Request, res: Response, err: Error) => {
    if (res.statusCode >= 500 || err) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },
  customSuccessMessage: (req: Request, res: Response) =>
    `${req.method} ${req.url} -> ${res.statusCode}`,
  customErrorMessage: (req: Request, res: Response, err: Error  ) =>
    `${req.method} ${req.url} -> ${res.statusCode} | ${err.message}`,
});

export default requestLogger;