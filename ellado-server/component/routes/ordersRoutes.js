const express = require("express");

const {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
} = require("../controllers/ordersController");

const router = express.Router();

// GET all orders
router.get("/", getOrders);

// GET order by ID
router.get("/:id", getOrderById);

// POST create an order
router.post("/", createOrder);

// PUT update an order
router.put("/:id", updateOrder);

// DELETE an order
router.delete("/:id", deleteOrder);

module.exports = router;