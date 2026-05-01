import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
    log:process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

// Connect to our MONGODB Database
const connectDB = async () => {
    try {
        await prisma.$connect()
        console.log("DB Connected via prisma");
    } catch (error) {   
        console.error(`DB connection error: ${error.message}`);
        process.exit(1);
    }
};

// Disconnect if there is and issue that can breake our server
const disconnectDB = async () => {
    await prisma.$disconnect();
};

export {prisma, connectDB, disconnectDB};