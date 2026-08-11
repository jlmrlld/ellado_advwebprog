const { HttpStatus } = require("../config/constants");
const Product = require("../models/Product");
const Category = require("../models/Category");

// Get all products
//task 1,2,& 3
exports.getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};

    // Filter
    if (req.query.category) {
      const category = await Category.findOne({
        category_name: req.query.category,
      });

      if (!category) {
        return res.status(HttpStatus.OK).json([]);
      }

      filter.category_id = category._id;
    }

    // search
    if (req.query.search) {
      filter.$or = [
        {
          product_name: {
            $regex: req.query.search,
            $options: "i",
          },
        },
        {
          product_description: {
            $regex: req.query.search,
            $options: "i",
          },
        },
      ];
    }

    // Sort products
    let sort = {};

    if (req.query.sort) {
      sort[req.query.sort] = 1;
    }

    const products = await Product.find(filter)
      .populate("category_id")
      .sort(sort)
      .skip(skip)
      .limit(limit);

    res.status(HttpStatus.OK).json({
      success: true,
      message: "Products retrieved successfully.",
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
};

// Get a single product
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "category_id"
    );

    if (!product) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Product not found",
      });
    }

    res.status(HttpStatus.OK).json(product);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching product",
      error: error.message,
    });
  }
};

// Create a product
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(HttpStatus.CREATED).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error creating product",
      error: error.message,
    });
  }
};

// Update a product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Product not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error updating product",
      error: error.message,
    });
  }
};

// Delete a product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "Product not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error deleting product",
      error: error.message,
    });
  }
};