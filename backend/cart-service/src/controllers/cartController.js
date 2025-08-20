const CartItem = require("../models/CartItem");
const { validateProduct } = require("../grpcClient");
const { validateUser } = require("../grpcUserClient");
// GET /api/cart/:userId
exports.getCart = async (req, res) => {
  const items = await CartItem.find({ userId: req.params.userId });
  res.json(items);
};

// POST /api/cart
exports.addItem = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  // gRPC product validation
  try {
    const product = await validateProduct(productId);
    if (!product.exists) {
        console.log("not exits")
      return res.status(404).json({ msg: "Product does not exist" });
    }
  } catch (err) {
    return res.status(500).json({ msg: "Failed to validate product", error: err.message });
  }

  // gRPC user validation
  try {
    const user = await validateUser(userId);
    console.log(user);
    if (!user.exists) return res.status(404).json({ msg: "Invalid userId" });

  } catch (err) {
    return res.status(500).json({ msg: "Failed to validate user", error: err.message });
  }

  // add entry to database 
  
  try {
    const existing = await CartItem.findOne({ userId, productId });
    if (existing) return res.status(400).json({ msg: "Item already in cart" });

    const item = await CartItem.create({ userId, productId, quantity });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ msg: "Error adding to cart", error: err.message });
  }
};

// PUT /api/cart
exports.updateItem = async (req, res) => {
  const { userId, productId, quantity } = req.body;
  const item = await CartItem.findOneAndUpdate(
    { userId, productId },
    { quantity },
    { new: true }
  );
  if (!item) return res.status(404).json({ msg: "Item not found" });
  res.json(item);
};

// DELETE /api/cart
exports.removeItem = async (req, res) => {
  const { userId, productId } = req.body;
  const result = await CartItem.findOneAndDelete({ userId, productId });
  if (!result) return res.status(404).json({ msg: "Item not found" });
  res.json({ msg: "Item removed" });
};
