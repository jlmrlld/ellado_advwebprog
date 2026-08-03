const express = require("express");

const {
  getCartItems,
  getCartItemById,
  createCartItem,
  updateCartItem,
  deleteCartItem,
} = require("../controllers/cartController");

const router = express.Router();

// GET all cart items
router.get("/", getCartItems);

// GET cart item by ID
router.get("/:id", getCartItemById);

// POST add item to cart
router.post("/", createCartItem);

// PUT update cart item
router.put("/:id", updateCartItem);

// DELETE remove item from cart
router.delete("/:id", deleteCartItem);

module.exports = router;