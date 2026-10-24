const { HttpStatus } = require("../config/constants");
const Product = require("../models/Product");
const Category = require("../models/Category");
const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "bulldogs-exchange/products",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }   
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

exports.getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 30;
    const skip = (page - 1) * limit;

    const filter = {};

    if (req.query.category) {
      const category = await Category.findOne({
        category_name: req.query.category,
      });

      if (!category) {
        return res.status(HttpStatus.OK).json([]);
      }

      filter.category_id = category._id;
    }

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

exports.createProduct = async (req, res) => {
  try {
    let image_url = "";
    let image_public_id = "";

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      image_url = result.secure_url;
      image_public_id = result.public_id;
    }

    const product = await Product.create({
      ...req.body,
      image_url,
      image_public_id,
    });

    res.status(HttpStatus.CREATED).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      success: false,
      message: "Error creating product",
      error: error.message,
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(HttpStatus.NOT_FOUND).json({
        success: false,
        message: "Product not found",
      });
    }

    const updateData = {
      ...req.body,
    };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      if (product.image_public_id) {
        await cloudinary.uploader.destroy(product.image_public_id);
      }

      updateData.image_url = result.secure_url;
      updateData.image_public_id = result.public_id;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(HttpStatus.OK).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR:", error);
    res.status(HttpStatus.BAD_REQUEST).json({
      success: false,
      message: "Error updating product",
      error: error.message,
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(HttpStatus.NOT_FOUND).json({
        success: false,
        message: "Product not found",
      });
    }

    if (product.image_public_id) {
      await cloudinary.uploader.destroy(product.image_public_id);
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(HttpStatus.OK).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error deleting product",
      error: error.message,
    });
  }
};

exports.uploadProductImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: "No image file uploaded.",
      });
    }

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "bulldogs-exchange/products",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      Readable.from(req.file.buffer).pipe(uploadStream);
    });

    res.status(HttpStatus.OK).json({
      success: true,
      message: "Product image uploaded successfully.",
      imageUrl: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error uploading product image.",
      error: error.message,
    });
  }
};