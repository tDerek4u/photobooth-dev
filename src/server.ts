import app from "./config/express.js";
import env from "./config/env.js";
import logger from "./helper/logger.pino.js";

app.listen(env.port, () => {
    logger.info(`Server is running on port ${env.port}`);
});