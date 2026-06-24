import mongoose from "mongoose";
import logger from "../helper/logger.pino.js";
import env from "../config/env.js";

const connectDB = async () => {
    if (!env.mongoUri) {
        logger.fatal("MongoDB URI is not defined in environment variables.");
        process.exit(1);
    }

    try {
        await mongoose.connect(env.mongoUri);
        logger.info("Connected to MongoDB Successfully.");
        
    } catch (error) {
        logger.fatal({error}, "Failed to connect to MongoDB.");
        process.exit(1);
    }
};

mongoose.connection.on("connected", () => {
    logger.info("Mongoose connection is open.");
});

mongoose.connection.on("error", (err) => {
    logger.error("Mongoose connection error:", err);
});

mongoose.connection.on("disconnected", () => {
    logger.warn("Mongoose connection is disconnected.");
});

process.on("SIGINT", async () => {
    await mongoose.connection.close();
    logger.info("Mongoose connection closed due to application termination.");
    process.exit(0);
});

export default connectDB;   
