const express = require("express");
const {
  getCartItems,
  getCartItemById,
  getCartItemsByUserId,
  createCartItem,
  updateCartItem,
  deleteCartItem,
} = require("../controllers/cartController");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Cart management APIs
 */

/**
 * @swagger
 * /api/cart:
 *   get:
 *     summary: Get all cart items
 *     tags: [Cart]
 *     responses:
 *       200:
 *         description: Cart items retrieved successfully
 *       500:
 *         description: Error fetching cart items
 */
router.get("/", getCartItems);

/**
 * @swagger
 * /api/cart/user/{userId}:
 *   get:
 *     summary: Get cart items by user ID
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: Cart items retrieved successfully
 *       500:
 *         description: Error fetching cart items for user
 */
router.get("/user/:userId", getCartItemsByUserId);

/**
 * @swagger
 * /api/cart/{id}:
 *   get:
 *     summary: Get cart item by ID
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Cart item ID
 *     responses:
 *       200:
 *         description: Cart item retrieved successfully
 *       404:
 *         description: Cart item not found
 *       500:
 *         description: Error fetching cart item
 */
router.get("/:id", getCartItemById);

/**
 * @swagger
 * /api/cart:
 *   post:
 *     summary: Add an item to the cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - product_id
 *               - quantity
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: User ID
 *               product_id:
 *                 type: string
 *                 description: Product ID
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 description: Quantity of the product
 *     responses:
 *       201:
 *         description: Item added to cart successfully
 *       400:
 *         description: Error adding item to cart
 */
router.post("/", createCartItem);

/**
 * @swagger
 * /api/cart/{id}:
 *   put:
 *     summary: Update a cart item
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Cart item ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 description: Updated quantity
 *     responses:
 *       200:
 *         description: Cart item updated successfully
 *       404:
 *         description: Cart item not found
 *       400:
 *         description: Error updating cart item
 */
router.put("/:id", updateCartItem);

/**
 * @swagger
 * /api/cart/{id}:
 *   delete:
 *     summary: Delete a cart item
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Cart item ID
 *     responses:
 *       200:
 *         description: Item removed from cart successfully
 *       404:
 *         description: Cart item not found
 *       500:
 *         description: Error removing cart item
 */
router.delete("/:id", deleteCartItem);

module.exports = router;