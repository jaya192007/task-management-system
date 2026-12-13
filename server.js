
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Import task routes
const taskRoutes = require("./routes/taskRoutes");

// Import error middleware
const errorMiddleware = require("./middleware/errorMiddleware");

// Middleware
app.use(express.json());

// Connect task routes
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Task Management API is running!");
});

// Error handling middleware
app.use(errorMiddleware);

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error.message);
    });

