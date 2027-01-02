import "dotenv/config";
import express from "express";
const app = express();
import morgan from "morgan";

//router imports
import healthRouter from "./routes/healthRouter.js";
import examsRouter from "./routes/examsRouter.js";
import authRouter from "./routes/authRouter.js";
import studentRouter from "./routes/studentRouter.js";
import staffRouter from "./routes/staffRouter.js";
import adminRouter from "./routes/adminRouter.js";

//middleware imports
import { notFound } from "./middleware/notFound.js";
import { errorHandlerMiddleware } from "./middleware/errorHandler.js";

//cookie-parser
import cookieParser from "cookie-parser";
import {
  authenticateUser,
  authorizeRoles,
} from "./middleware/authMiddleware.js";

// security imports
import helmet from "helmet";
import cors from "cors";

//path imports
import { dirname } from "path";
import { fileURLToPath } from "url";
import path from "path";

import YAML from "yamljs";
import swaggerUI from "swagger-ui-express";

const __dirname = dirname(fileURLToPath(import.meta.url));

const swaggerDocument = YAML.load(path.join(__dirname, "docs", "swagger.yaml"));

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(express.json());
app.use(helmet());
app.set("trust proxy", 1);

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use("/api/v1/health", healthRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/exams", examsRouter);
app.use(
  "/api/v1/student",
  authenticateUser,
  authorizeRoles("student"),
  studentRouter,
);
app.use(
  "/api/v1/staff",
  authenticateUser,
  authorizeRoles("staff"),
  staffRouter,
);
app.use(
  "/api/v1/admin",
  authenticateUser,
  authorizeRoles("admin"),
  adminRouter,
);

// Initialize Swagger UI
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocument));

app.use(notFound);
app.use(errorHandlerMiddleware);

export default app;
