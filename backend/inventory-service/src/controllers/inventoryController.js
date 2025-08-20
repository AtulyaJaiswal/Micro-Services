const Inventory = require("../models/Inventory");

// Get stock for all products
exports.getAllInventory = async (req, res) => {
  const stock = await Inventory.find();
  res.json(stock);
};

// Get stock for one product
exports.getProductStock = async (req, res) => {
  const stock = await Inventory.findOne({ productId: req.params.productId });
  if (!stock) return res.status(404).json({ msg: "Product not found in inventory" });
  res.json(stock);
};

// Add/Update stock (Admin)
exports.addOrUpdateStock = async (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId || quantity == null) return res.status(400).json({ msg: "Missing fields" });

  const stock = await Inventory.findOneAndUpdate(
    { productId },
    { $inc: { quantity } },
    { new: true, upsert: true }
  );

  res.json(stock);
};

// Reserve stock (used by Order service)
exports.reserveStock = async (req, res) => {
  const { productId, quantity } = req.body;

  const stock = await Inventory.findOne({ productId });
  if (!stock || stock.quantity < quantity)
    return res.status(400).json({ msg: "Insufficient stock" });

  stock.quantity -= quantity;
  await stock.save();

  res.json({ msg: "Stock reserved", stock });
};
