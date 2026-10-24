require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const connectDB = require("./component/config/db");

const productRoutes = require("./component/routes/productRoutes");
const categoryRoutes = require("./component/routes/categoryRoutes");
const cartRoutes = require("./component/routes/cartRoutes");
const orderRoutes = require("./component/routes/ordersRoutes");
const reviewRoutes = require("./component/routes/reviewsRoutes");
const userRoutes = require("./component/routes/usersRoutes");
const { swaggerDocs } = require('./component/config/swagger')

const {
  auditLoggerMiddleware,
} = require("./component/middleware/auditLoggerMiddleware");

const app = express();

connectDB();

const corsOptions = {
  origin: function (origin, callback) {
    if (origin === "http://localhost:5173" || !origin) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },

  credentials: true,

  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],

  allowedHeaders: [
    "Origin",
    "X-Requested-With",
    "Accept",
    "Content-Type",
    "Authorization"
  ]
};

app.use(cors(corsOptions));

app.use(express.json());

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "blob:"],
        connectSrc: ["'self'"],
        fontSrc: ["'self'", "data:"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },

    frameguard: {
      action: "sameorigin",
    },

    referrerPolicy: {
      policy: "strict-origin-when-cross-origin",
    },
  })
);

app.use(auditLoggerMiddleware);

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

swaggerDocs(app, PORT);

app.listen(PORT, err => {
  if (err) {
    console.error("Error starting server: ", err);
    return;
  }
  console.log(`Server running on port: ${PORT}`);
});

module.exports = app;