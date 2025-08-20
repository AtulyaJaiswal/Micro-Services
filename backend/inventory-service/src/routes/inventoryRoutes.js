const express = require("express");
const router = express.Router();
const {
  getAllInventory,
  getProductStock,
  addOrUpdateStock,
  reserveStock
} = require("../controllers/inventoryController");

// Admin endpoints
router.post("/", addOrUpdateStock);         // Add or update stock
router.get("/", getAllInventory);           // Get all inventory
router.get("/:productId", getProductStock); // Get one product's stock

// Called by Order service before placing order
router.post("/reserve", reserveStock);

module.exports = router;
