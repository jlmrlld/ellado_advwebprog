const { HttpStatus } = require("../config/constants");

const User = require("../models/Users");

// Get all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(HttpStatus.OK).json(users);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
};

// Get a single user
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "User not found",
      });
    }

    res.status(HttpStatus.OK).json(user);
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching user",
      error: error.message,
    });
  }
};

// Create a user
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(HttpStatus.CREATED).json({
      message: "User created successfully",
      user: userResponse,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error creating user",
      error: error.message,
    });
  }
};

// Update a user
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!user) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "User not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    res.status(HttpStatus.BAD_REQUEST).json({
      message: "Error updating user",
      error: error.message,
    });
  }
};

// Delete a user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "User not found",
      });
    }

    res.status(HttpStatus.OK).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error deleting user",
      error: error.message,
    });
  }
};