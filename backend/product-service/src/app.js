require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const startGrpcServer = require('./grpcServer');
const productRoutes = require("./routes/productRoutes");

startGrpcServer();
const app = express();
app.use(express.json());
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 3002;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB (Product Service)");
    app.listen(PORT, () => console.log(`Product service running on port ${PORT}`));
  })
  .catch(err => console.error("MongoDB connection error:", err));
