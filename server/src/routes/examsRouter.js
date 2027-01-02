import { Router } from "express";
const router = Router();
import { getAllExams } from "../controllers/examsController.js";
import {
  authenticateUser,
  authorizeRoles,
} from "../middleware/authMiddleware.js";

router.route("/").get(authenticateUser, authorizeRoles("student"), getAllExams);

export default router;
