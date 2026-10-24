const { body, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  next();
};

//validate user
const userValidation = [
  body("name")
    .isString()
    .withMessage("Name must be a string")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters long")
    .trim(),

  body("email")
    .isEmail()
    .withMessage("Invalid email address")
    .normalizeEmail(),

  body("password")
    .isString()
    .withMessage("Password must be a string")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one number"),

  body("contact_number")
    .isString()
    .withMessage("Contact number must be a string")
    .notEmpty()
    .withMessage("Contact number is required")
    .trim(),

  body("role")
    .optional()
    .isIn(["Customer", "Admin"])
    .withMessage("Role must be either Customer or Admin"),

  handleValidationErrors,
];

//product validations
const productValidation = [
  body("product_name")
    .isString()
    .withMessage("Product name must be a string")
    .notEmpty()
    .withMessage("Product name is required")
    .trim(),

  body("product_description")
    .isString()
    .withMessage("Product description must be a string")
    .notEmpty()
    .withMessage("Product description is required")
    .trim(),

  body("price")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),

  body("stock")
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative number"),

  body("category_id")
    .isMongoId()
    .withMessage("Category ID must be a valid MongoDB ObjectId"),

  body("availability_status")
    .optional()
    .isIn(["Available", "Unavailable"])
    .withMessage("Availability status must be either Available or Unavailable"),

  handleValidationErrors,
];

module.exports = { userValidation, productValidation };