import express, {type Request, type Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import router from '../routers/routers.js';
import logger from '../helper/logger.pino.js';
import requestLogger from '../helper/logger.request.js';
import errorHandler from '../helper/logger.errorHandler.js';
import connectDB from '../db/db.js';

const app = express();

app.get("/", (req: Request, res: Response) => {
    res.send("server is running");
    logger.info("Server is running on port 3000");
    
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(bodyParser.json());
app.use(requestLogger);
app.use(errorHandler);

connectDB();

app.use("/api", router);

app.get("/test", (req: Request, res: Response) => {
    res.send(`Test endpoint is working!`);
    logger.info("Test endpoint is working!");
    res.json({ status: "success", message: "Test endpoint is working!" });
});

export default app;
