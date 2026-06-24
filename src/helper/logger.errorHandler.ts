import { type Request, type Response, type NextFunction } from "express";
import logger from "./logger.pino.js";

const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    logger.error({err, path: req.path, method: req.method, body: req.body}, "Unhandled error occurred");
    res.status(500).json({ message: "Internal Server Error" });
}

export default errorHandler;