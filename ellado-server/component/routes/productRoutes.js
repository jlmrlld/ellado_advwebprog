const express = require("express");
const authentication = require("../middleware/authentication");
const authorization = require("../middleware/authorization");
const { productValidation } = require("../middleware/validationMiddleware");
const upload = require("../middleware/uploadImageMiddleware");

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage
} = require("../controllers/productController");

const router = express.Router();

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of products per page
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter products by category
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search products by name or description
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Sort products by a field
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 *       500:
 *         description: Error fetching products
 */
router.get("/", getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 65a123456789abcdef123456
 *     responses:
 *       200:
 *         description: Product retrieved successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Error fetching product
 */
router.get("/:id", getProductById);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - product_name
 *               - product_description
 *               - price
 *               - stock
 *               - category_id
 *             properties:
 *               product_name:
 *                 type: string
 *                 example: Test Shoes
 *               product_description:
 *                 type: string
 *                 example: A pair of test shoes
 *               price:
 *                 type: number
 *                 example: 599
 *               stock:
 *                 type: integer
 *                 example: 10
 *               category_id:
 *                 type: string
 *                 example: 65a123456789abcdef123456
 *               availability_status:
 *                 type: string
 *                 enum: [Available, Unavailable]
 *                 example: Available
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Product created successfully
 *       400:
 *         description: Error creating product
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 */
router.post(
  "/",
  authentication,
  authorization("Admin"),
  upload.single("image"),
  productValidation,
  createProduct
);

/**
 * @swagger
 * /api/products/{id}/upload-image:
 *   post:
 *     summary: Upload a product image
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 65a123456789abcdef123456
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Product image uploaded successfully
 *       400:
 *         description: No image file uploaded
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Error uploading product image
 */
router.post(
  "/:id/upload-image",
  authentication,
  authorization("Admin"),
  upload.single("image"),
  uploadProductImage
);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Update a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 65a123456789abcdef123456
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               product_name:
 *                 type: string
 *                 example: Updated Shoes
 *               product_description:
 *                 type: string
 *                 example: Updated product description
 *               price:
 *                 type: number
 *                 example: 699
 *               stock:
 *                 type: integer
 *                 example: 15
 *               category_id:
 *                 type: string
 *                 example: 65a123456789abcdef123456
 *               availability_status:
 *                 type: string
 *                 enum: [Available, Unavailable]
 *                 example: Available
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       400:
 *         description: Error updating product
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Product not found
 */
router.put(
  "/:id",
  authentication,
  authorization("Admin"),
  upload.single("image"),
  productValidation,
  updateProduct
);

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 65a123456789abcdef123456
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Product not found
 *       500:
 *         description: Error deleting product
 */
router.delete(
  "/:id",
  authentication,
  authorization("Admin"),
  deleteProduct
);

module.exports = router;