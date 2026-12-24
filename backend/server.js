
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const connectMasterDB = require("./src/config/masterDB");

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/api/health", (req, res) => {

    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json({
        message: "TenantOS backend is running",
        status: isConnected ? "success" : "unavailable",
        database: isConnected ? "Connected" : "Disconnected"
    });

});

const startServer = async () => {
    try {
        await connectMasterDB();

        app.listen(PORT, () => {
            console.log(`TenantOS server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
