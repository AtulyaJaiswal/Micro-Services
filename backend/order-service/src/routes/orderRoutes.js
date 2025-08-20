const express = require("express");
const router = express.Router();
const {
  placeOrder,
  getUserOrders,
  getAllOrders
} = require("../controllers/orderController");

// Place order
router.post("/", placeOrder);

// User order history
router.get("/:userId", getUserOrders);

// Admin: get all orders
router.get("/", getAllOrders);

module.exports = router;
