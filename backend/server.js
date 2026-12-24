const express = require("express");

const app = express();

const PORT = 5000;

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "TenantOS backend is running successfully",
        status: "success"
    });
});

app.listen(PORT, () => {
    console.log(`TenantOS server running on port ${PORT}`);
});