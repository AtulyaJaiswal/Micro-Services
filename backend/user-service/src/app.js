require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const startGrpcServer = require('./grpcServer');
const userRoutes = require("./routes/userRoutes");

startGrpcServer();
const app = express();
app.use(express.json());

app.use("/api", userRoutes);

const PORT = process.env.PORT || 3001;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`User service running on port ${PORT}`));
  })
  .catch(err => console.error("MongoDB connection error:", err));
