const { HttpStatus } = require("../config/constants");

const Order = require("../models/Orders");

// Get all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user_id");

    res.status(HttpStatus.OK).json(orders);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching orders",
      error: error.message,
    });
  }
};

// Get a single order
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("user_id");

    if (!order) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Order not found",
      });
    }

    res.status(HttpStatus.OK).json(order);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching order",
      error: error.message,
    });
  }
};

// Create an order
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);

    res.status(HttpStatus.CREATED).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error creating order",
      error: error.message,
    });
  }
};

// Update an order
exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!order) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Order not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Order updated successfully",
      order,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error updating order",
      error: error.message,
    });
  }
};

// Delete an order
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Order not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Order deleted successfully",
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error deleting order",
      error: error.message,
    });
  }
};