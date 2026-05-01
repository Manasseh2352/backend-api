import express from "express"
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";

// Import routes
import blogRoutes from "./routes/blogRoutes.js";
import authRoutes from "./routes/authRoutes.js";

config();
connectDB();

const app = express();

// API Routes
app.use("/blogs", blogRoutes);
app.use("/auth", authRoutes);

const PORT = 5001
app.listen(PORT, () => {
    console.log(`server is running on PORT ${PORT}`)
});

// Handle unhandeled promise rejection
process.on("unhandledRejection", (err) => {
    console.error("Unhandeled Rejection:", err);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    });
});

// Handel uncaught exceptions
process.on("uncaughtException", async (err) => {
    console.error("Uncaught Exception:", err);
    await disconnectDB();
    process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", async () => {
    console.log("SIGTERM recived, shutting down gracefully");
    server.close(async () => {
        await disconnectDB();
        process.exit(0);
    });
});