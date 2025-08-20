require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const inventoryRoutes = require("./routes/inventoryRoutes");

const app = express();
app.use(express.json());
app.use("/api/inventory", inventoryRoutes);

const PORT = process.env.PORT || 3005;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB (Inventory Service)");
    app.listen(PORT, () => console.log(`Inventory service running on port ${PORT}`));
  })
  .catch(err => console.error("MongoDB connection error:", err));
