const express = require("express");

const {
  getCartItems,
  getCartItemById,
  createCartItem,
  updateCartItem,
  deleteCartItem,
} = require("../controllers/cartController");

const router = express.Router();

router.get("/", getCartItems);

router.get("/:id", getCartItemById);

router.post("/", createCartItem);

router.put("/:id", updateCartItem);

router.delete("/:id", deleteCartItem);

module.exports = router;