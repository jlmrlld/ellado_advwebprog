const Cart = require("../models/Cart");

// Get all cart items
exports.getCartItems = async (req, res) => {
  try {
    const cartItems = await Cart.find()
      .populate("user_id")
      .populate("product_id");

    res.status(200).json(cartItems);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching cart items",
      error: error.message,
    });
  }
};

// Get cart item by ID
exports.getCartItemById = async (req, res) => {
  try {
    const cartItem = await Cart.findById(req.params.id)
      .populate("user_id")
      .populate("product_id");

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.status(200).json(cartItem);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching cart item",
      error: error.message,
    });
  }
};

// Add item to cart
exports.createCartItem = async (req, res) => {
  try {
    const cartItem = await Cart.create(req.body);

    res.status(201).json({
      message: "Item added to cart successfully",
      cartItem,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error adding item to cart",
      error: error.message,
    });
  }
};

// Update cart item
exports.updateCartItem = async (req, res) => {
  try {
    const cartItem = await Cart.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      message: "Cart item updated successfully",
      cartItem,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error updating cart item",
      error: error.message,
    });
  }
};

// Remove item from cart
exports.deleteCartItem = async (req, res) => {
  try {
    const cartItem = await Cart.findByIdAndDelete(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      message: "Item removed from cart successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error removing cart item",
      error: error.message,
    });
  }
};