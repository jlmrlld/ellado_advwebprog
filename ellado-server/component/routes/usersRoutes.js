const express = require("express");
const authentication = require("../middleware/authentication");
const authorization = require("../middleware/authorization");

const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  registerUser,
  loginUser
} = require("../controllers/usersController");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/", authentication, authorization("Admin"), getUsers);
router.get("/:id", authentication, authorization("Admin"), getUserById);

router.post("/", authentication, authorization("Admin"), createUser);

router.delete("/:id", authentication, authorization("Admin"), deleteUser);

router.put("/:id", authentication, updateUser);


module.exports = router;