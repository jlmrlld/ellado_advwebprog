const express = require("express");

const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/usersController");

const router = express.Router();

// GET all users
router.get("/", getUsers);

// GET user by ID
router.get("/:id", getUserById);

// POST create a user
router.post("/", createUser);

// PUT update a user
router.put("/:id", updateUser);

// DELETE a user
router.delete("/:id", deleteUser);

module.exports = router;