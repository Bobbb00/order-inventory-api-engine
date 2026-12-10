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
import YAML from "yamljs";
import path from "path";
import swaggerUi from "swagger-ui-express";
import { apiLimiter } from "./middlewares/rateLimit.middleware.js";

const swaggerDocument = YAML.load(
  path.resolve(process.cwd(), "docs/openapi.yaml"),
);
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
app.use("/api/auth", apiLimiter, authRouter);

// user
app.use("/api/users", apiLimiter, userRoutes);

// product
app.use("/api/products", apiLimiter, productRoutes);

// order
app.use("/api/orders", apiLimiter, orderRoutes);

// docs api
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
