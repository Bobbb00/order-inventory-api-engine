import "dotenv/config";
import express from "express";
import cors from "cors";
import {
  errorHandler,
  notFoundHandler,
} from "./middlewares/error.middleware.js";
import authRouter from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import productRoutes from "./routes/product.route.js";
import orderRoutes from "./routes/order.route.js";
import morgan from "morgan";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Capstone RESTful API Engine is Running...",
  });
});

// auth
app.use("/api/auth", authRouter);

// user
app.use("/api/users", userRoutes);

// product
app.use("/api/products", productRoutes);

// order
app.use("/api/orders", orderRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
