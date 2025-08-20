const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  productId: { type: String, required: true },
  quantity: { type: Number, required: true }
}, { timestamps: true });

cartItemSchema.index({ userId: 1, productId: 1 }, { unique: true });

module.exports = mongoose.models.CartItem || mongoose.model("CartItem", cartItemSchema);
