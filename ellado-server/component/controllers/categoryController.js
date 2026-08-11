const { HttpStatus } = require("../config/constants");

const Category = require("../models/Category");

// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    res.status(HttpStatus.OK).json(categories);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching categories",
      error: error.message,
    });
  }
};

// Get a single category
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Category not found",
      });
    }

    res.status(HttpStatus.OK).json(category);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching category",
      error: error.message,
    });
  }
};

// Create a category
exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);

    res.status(HttpStatus.CREATED).json({
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error creating category",
      error: error.message,
    });
  }
};

// Update a category
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!category) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Category not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error updating category",
      error: error.message,
    });
  }
};

// Delete a category
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Category not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Category deleted successfully",
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error deleting category",
      error: error.message,
    });
  }
};