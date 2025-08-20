require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cartRoutes = require("./routes/cartRoutes");

const app = express();
app.use(express.json());

app.use("/api/cart", cartRoutes);

const PORT = process.env.PORT || 3003;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB (Cart Service)");
    app.listen(PORT, () => console.log(`Cart service running on port ${PORT}`));
  })
  .catch(err => console.error("MongoDB connection error:", err));
