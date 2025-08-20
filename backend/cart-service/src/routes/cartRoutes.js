const express = require("express");
const router = express.Router();
const {
  getCart,
  addItem,
  updateItem,
  removeItem
} = require("../controllers/cartController");

router.get("/:userId", getCart);
router.post("/", addItem);
router.put("/", updateItem);
router.delete("/", removeItem);

module.exports = router;
