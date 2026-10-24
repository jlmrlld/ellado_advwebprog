const { HttpStatus } = require("../config/constants");
const User = require("../models/Users");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {
  recordFailedLogin,
  resetLoginAttempts,
} = require("../middleware/rateLimiterMiddleware");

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

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, contact_number, role } = req.body;

    if (!name || !email || !password || !contact_number || !role) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "Please provide all required fields",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      contact_number,
      role,
    });

    res.status(HttpStatus.CREATED).json({
      message: "User created successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        contact_number: newUser.contact_number,
        role: newUser.role,
      },
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "User creation failed",
      error: error.message,
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const requestedUserId = req.params.id;
    const loggedInUserId = req.user.id;

    if (loggedInUserId.toString() !== requestedUserId.toString()) {
      return res.status(HttpStatus.FORBIDDEN).json({
        message: "You are not authorized to update this user",
      });
    }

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

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, contact_number, role } = req.body;

    if (!name || !email || !password || !contact_number || !role) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "Please provide all required fields",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      contact_number,
      role: role || "Customer",
    });

    res.status(HttpStatus.CREATED).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        contact_number: newUser.contact_number,
        role: newUser.role,
      },
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "Please provide email and password",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      recordFailedLogin(req);

      return res.status(HttpStatus.UNAUTHORIZED).json({
        message: "Invalid email or password",
      });
    }

    if (!user.is_active) {
    return res.status(HttpStatus.FORBIDDEN).json({
      message: "Your account is inactive. Please contact the administrator.",
    });
  }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      recordFailedLogin(req);

      return res.status(HttpStatus.UNAUTHORIZED).json({
        message: "Invalid email or password",
      });
    }
    resetLoginAttempts(req);

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.status(HttpStatus.OK).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        contact_number: user.contact_number,
        role: user.role,
        is_active: user.is_active,
      },
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "Current password and new password are required.",
      });
    }

    if (req.user.id.toString() !== req.params.id.toString()) {
      return res.status(HttpStatus.FORBIDDEN).json({
        message: "You are not authorized to change this password.",
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "User not found.",
      });
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "Current password is incorrect.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "New password must be at least 8 characters.",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    res.status(HttpStatus.OK).json({
      message: "Password changed successfully.",
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error changing password.",
      error: error.message,
    });
  }
};

exports.adminUpdateUser = async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(HttpStatus.FORBIDDEN).json({
        message: "Admin access required",
      });
    }

    const { name, email, contact_number, role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        contact_number,
        role,
      },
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

exports.updateUserStatus = async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(HttpStatus.FORBIDDEN).json({
        message: "Admin access required",
      });
    }

    const { is_active } = req.body;

    if (typeof is_active !== "boolean") {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "is_active must be true or false",
      });
    }

    if (req.user.id.toString() === req.params.id.toString()) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "You cannot deactivate your own account",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { is_active },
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
      message: `User ${
        is_active ? "activated" : "deactivated"
      } successfully`,
      user,
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error updating user status",
      error: error.message,
    });
  }
};