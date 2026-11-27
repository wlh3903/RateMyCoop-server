import client from "./database";

async function startServer() {
    try {
        await client.connect();

        console.log("Connected to MongoDB");

        // Initialize your Express application here
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error);
        process.exit(1);
    }
}

export default startServer;