const express = require("express");

const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

const router = express.Router();

// GET all categories
router.get("/", getCategories);

// GET category by ID
router.get("/:id", getCategoryById);

// POST create a category
router.post("/", createCategory);

// PUT update a category
router.put("/:id", updateCategory);

// DELETE a category
router.delete("/:id", deleteCategory);

module.exports = router;