const { HttpStatus } = require("../config/constants");

const Order = require("../models/Orders");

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

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user_id")
      .populate("items.product_id");

    if (!order) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Order not found",
      });
    }

    if (req.user.role === "Admin") {
      return res.status(HttpStatus.OK).json(order);
    }

    if (order.user_id._id.toString() !== req.user.id.toString()) {
      return res.status(HttpStatus.FORBIDDEN).json({
        message: "You are not authorized to view this order",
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

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user_id: req.user.id,
    })
      .populate("user_id")
      .populate("items.product_id")
      .sort({ order_date: -1 });

    res.status(HttpStatus.OK).json(orders);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching your orders",
      error: error.message,
    });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const {
      items,
      total_amount,
    } = req.body;

    if (
      !items ||
      items.length === 0 ||
      total_amount === undefined
    ) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "Please provide all required order details",
      });
    }

    const order = await Order.create({
      user_id: req.user.id,
      items,
      total_amount,
      payment_status: "Pending",
      order_status: "Pending",
    });

    res.status(HttpStatus.CREATED).json({
      message: "Order confirmed successfully",
      order,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error creating order",
      error: error.message,
    });
  }
};

exports.updateOrder = async (req, res) => {
  try {
    const { order_status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Ready for Claiming",
      "Claimed",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(order_status)) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "Invalid order status",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { order_status },
      {
        new: true,
        runValidators: true,
      }
    ).populate("user_id");

    if (!order) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Order not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: `Order status updated to ${order_status}`,
      order,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error updating order",
      error: error.message,
    });
  }
};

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