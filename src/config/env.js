const dotenv = require("dotenv");

dotenv.config();

const requiredEnvs = [
    "MONGODB_URI",
    "JWT_SECRET"
];

requiredEnvs.forEach((key) => {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
});

module.exports = {
    PORT: process.env.PORT || 5000,
    NODE_ENV: process.env.NODE_ENV || "development",
    MONGODB_URI: process.env.MONGODB_URI,
    JWT_SECRET: process.env.JWT_SECRET,
};