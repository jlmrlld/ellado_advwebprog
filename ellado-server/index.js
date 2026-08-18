require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./component/config/db");

const productRoutes = require("./component/routes/productRoutes");
const categoryRoutes = require("./component/routes/categoryRoutes");
const cartRoutes = require("./component/routes/cartRoutes");
const orderRoutes = require("./component/routes/ordersRoutes");
const reviewRoutes = require("./component/routes/reviewsRoutes");
const userRoutes = require("./component/routes/usersRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/users", userRoutes);
app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Backend API is running",
  });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});