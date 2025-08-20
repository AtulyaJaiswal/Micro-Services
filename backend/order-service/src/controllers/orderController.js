const Order = require("../models/Order");

exports.placeOrder = async (req, res) => {
  const { userId, items, totalAmount } = req.body;

  if (!userId || !items || items.length === 0 || !totalAmount)
    return res.status(400).json({ msg: "Missing required fields" });

  try {
    const order = await Order.create({ userId, items, totalAmount });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ msg: "Failed to place order", error: err.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Failed to get orders", error: err.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Failed to get orders", error: err.message });
  }
};
