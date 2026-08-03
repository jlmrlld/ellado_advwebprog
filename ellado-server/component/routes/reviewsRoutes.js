const express = require("express");

const {
  getReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} = require("../controllers/reviewsController");

const router = express.Router();

// GET all reviews
router.get("/", getReviews);

// GET review by ID
router.get("/:id", getReviewById);

// POST create a review
router.post("/", createReview);

// PUT update a review
router.put("/:id", updateReview);

// DELETE a review
router.delete("/:id", deleteReview);

module.exports = router;