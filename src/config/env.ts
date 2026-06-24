import dotenv from 'dotenv';
dotenv.config();

const env = {
     port: process.env.PORT || 3000,
     nodeEnv: process.env.NODE_ENV || "development",
     logLevel: process.env.LOG_LEVEL || "debug",
     mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/photobooth",
    };

    
export default env;
