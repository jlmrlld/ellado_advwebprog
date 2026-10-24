const express = require("express");
const authentication = require("../middleware/authentication");
const authorization = require("../middleware/authorization");
const { userValidation } = require("../middleware/validationMiddleware");
const { loginLimiter } = require("../middleware/rateLimiterMiddleware");

const {
  getUsers,
  getUserById,
  changePassword,
  createUser,
  updateUser,
  deleteUser,
  registerUser,
  loginUser,
  adminUpdateUser,
  updateUserStatus,
} = require("../controllers/usersController");

const router = express.Router();

/**
 * @swagger
 * /api/users/admin:
 *   post:
 *     summary: Create a user as an administrator
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - contact_number
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: Admin Created User
 *               email:
 *                 type: string
 *                 example: admincreated@example.com
 *               password:
 *                 type: string
 *                 example: Password123
 *               contact_number:
 *                 type: string
 *                 example: "09123456789"
 *               role:
 *                 type: string
 *                 example: Customer
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: User already exists or invalid data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Error creating user
 */
router.post("/admin", authentication, authorization("Admin"), createUser);

/**
 * @swagger
 * /api/users/admin/{id}:
 *   put:
 *     summary: Update a user as an administrator
 *     tags: [Users]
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
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Updated User
 *               email:
 *                 type: string
 *                 example: updated@example.com
 *               contact_number:
 *                 type: string
 *                 example: "09987654321"
 *               role:
 *                 type: string
 *                 example: Customer
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Error updating user
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: User not found
 */
router.put("/admin/:id", authentication, authorization("Admin"), adminUpdateUser);

/**
 * @swagger
 * /api/users/admin/{id}/status:
 *   patch:
 *     summary: Update user account status
 *     tags: [Users]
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
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - is_active
 *             properties:
 *               is_active:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: User status updated successfully
 *       400:
 *         description: Invalid status or cannot deactivate own account
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: User not found
 *       500:
 *         description: Error updating user status
 */
router.patch(
  "/admin/:id/status",
  authentication,
  authorization("Admin"),
  updateUserStatus
);

/**
 * @swagger
 * /api/users/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - contact_number
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: Juan Dela Cruz
 *               email:
 *                 type: string
 *                 example: juan@example.com
 *               password:
 *                 type: string
 *                 example: Password123
 *               contact_number:
 *                 type: string
 *                 example: "09123456789"
 *               role:
 *                 type: string
 *                 example: Customer
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Missing required fields or user already exists
 *       500:
 *         description: Registration failed
 */
router.post("/register", userValidation, registerUser);

/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: Login a user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: juan@example.com
 *               password:
 *                 type: string
 *                 example: Password123
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Email and password are required
 *       401:
 *         description: Invalid email or password
 *       403:
 *         description: Account is inactive
 *       500:
 *         description: Login failed
 */
router.post("/login", loginLimiter, loginUser);

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Error fetching users
 */
router.get("/", authentication, authorization("Admin"), getUsers);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     tags: [Users]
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
 *         description: User retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: User not found
 *       500:
 *         description: Error fetching user
 */
router.get("/:id", authentication, authorization("Admin"), getUserById);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update a user's own information
 *     tags: [Users]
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
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Updated User
 *               email:
 *                 type: string
 *                 example: updated@example.com
 *               contact_number:
 *                 type: string
 *                 example: "09987654321"
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Error updating user
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User is not authorized to update this account
 *       404:
 *         description: User not found
 */
router.put("/:id", authentication, updateUser);

/**
 * @swagger
 * /api/users/{id}/password:
 *   put:
 *     summary: Change user password
 *     tags: [Users]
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
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - currentPassword
 *               - newPassword
 *             properties:
 *               currentPassword:
 *                 type: string
 *                 example: Password123
 *               newPassword:
 *                 type: string
 *                 example: NewPassword123
 *     responses:
 *       200:
 *         description: Password changed successfully
 *       400:
 *         description: Invalid current password or new password
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User is not authorized
 *       404:
 *         description: User not found
 */
router.put("/:id/password", authentication, changePassword);

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - contact_number
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: Test User
 *               email:
 *                 type: string
 *                 example: testuser@example.com
 *               password:
 *                 type: string
 *                 example: Password123
 *               contact_number:
 *                 type: string
 *                 example: "09123456789"
 *               role:
 *                 type: string
 *                 example: Customer
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Invalid data or user already exists
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Error creating user
 */
router.post(
  "/",
  authentication,
  authorization("Admin"),
  userValidation,
  createUser
);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete a user
 *     tags: [Users]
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
 *         description: User deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: User not found
 *       500:
 *         description: Error deleting user
 */
router.delete("/:id", authentication, authorization("Admin"), deleteUser);

module.exports = router;