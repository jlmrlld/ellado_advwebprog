const { HttpStatus } = require("../config/constants");
const Review = require("../models/Reviews");

exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("product_id")
      .populate("user_id");

    res.status(HttpStatus.OK).json(reviews);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching reviews",
      error: error.message,
    });
  }
};

exports.getReviewsByProduct = async (req, res) => {
  try {
    const reviews = await Review.find({
      product_id: req.params.productId,
    })
      .populate("product_id")
      .populate("user_id");

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product reviews",
      error: error.message,
    });
  }
};

exports.getReviewById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate("product_id")
      .populate("user_id");

    if (!review) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Review not found",
      });
    }

    res.status(HttpStatus.OK).json(review);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching review",
      error: error.message,
    });
  }
};

exports.createReview = async (req, res) => {
  try {
    const review = await Review.create(req.body);

    res.status(HttpStatus.CREATED).json({
      message: "Review created successfully",
      review,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error creating review",
      error: error.message,
    });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!review) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Review not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Review updated successfully",
      review,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error updating review",
      error: error.message,
    });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Review not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Review deleted successfully",
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error deleting review",
      error: error.message,
    });
  }
};