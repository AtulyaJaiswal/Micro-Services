require("dotenv").config();
const express = require('express');
const mongoose = require("mongoose");
const paymentRoutes = require('./routes/paymentRoutes');

const app = express();
app.use(express.json());


// Routes
app.use('/api/payment', paymentRoutes);

// Start server
const PORT = process.env.PORT || 3006;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB (Product Service)");
    app.listen(PORT, () => console.log(`Product service running on port ${PORT}`));
  })
  .catch(err => console.error("MongoDB connection error:", err));