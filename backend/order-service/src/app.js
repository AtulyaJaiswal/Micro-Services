require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
app.use(express.json());
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 3004;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB (Order Service)");
    app.listen(PORT, () => console.log(`Order service running on port ${PORT}`));
  })
  .catch(err => console.error("MongoDB connection error:", err));
