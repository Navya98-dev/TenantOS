
const mongoose = require("mongoose");

const connectMasterDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Master MongoDB connected successfully");
};

module.exports = connectMasterDB;
