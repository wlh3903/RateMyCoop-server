import client from "./database";
import logger from "../config/logger";

async function startServer() {
    try {
        await client.connect();

        logger.info("Connected to MongoDB");

        // Initialize your Express application here
    } catch (error) {
        logger.error({ err: error }, "Failed to connect to MongoDB");
        process.exit(1);
    }
}

export default startServer;
