const { HttpStatus } = require("../config/constants");

const Cart = require("../models/Cart");

exports.getCartItems = async (req, res) => {
  try {
    const cartItems = await Cart.find()
      .populate("user_id")
      .populate("product_id");

    res.status(HttpStatus.OK).json(cartItems);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching cart items",
      error: error.message,
    });
  }
};

exports.getCartItemsByUserId = async (req, res) => {
  try {
    const cartItems = await Cart.find({
      user_id: req.params.userId,
    })
      .populate("user_id")
      .populate("product_id");

    res.status(HttpStatus.OK).json(cartItems);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching cart items for user",
      error: error.message,
    });
  }
};

exports.getCartItemById = async (req, res) => {
  try {
    const cartItem = await Cart.findById(req.params.id)
      .populate("user_id")
      .populate("product_id");

    if (!cartItem) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Cart item not found",
      });
    }

    res.status(HttpStatus.OK).json(cartItem);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching cart item",
      error: error.message,
    });
  }
};

exports.createCartItem = async (req, res) => {
  try {
    const cartItem = await Cart.create(req.body);

    res.status(HttpStatus.CREATED).json({
      message: "Item added to cart successfully",
      cartItem,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error adding item to cart",
      error: error.message,
    });
  }
};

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
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Cart item not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Cart item updated successfully",
      cartItem,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error updating cart item",
      error: error.message,
    });
  }
};

exports.deleteCartItem = async (req, res) => {
  try {
    const cartItem = await Cart.findByIdAndDelete(req.params.id);

    if (!cartItem) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Cart item not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Item removed from cart successfully",
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error removing cart item",
      error: error.message,
    });
  }
};