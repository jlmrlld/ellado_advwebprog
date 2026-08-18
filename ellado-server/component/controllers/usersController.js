const { HttpStatus } = require("../config/constants");

const User = require("../models/Users");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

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

//register user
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

//login user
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
      return res.status(HttpStatus.UNAUTHORIZED).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(HttpStatus.UNAUTHORIZED).json({
        message: "Invalid email or password",
      });
    }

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
      },
    });
  } catch (error) {
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Login failed",
      error: error.message,
    });
  }
};