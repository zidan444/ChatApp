import express from "express";
import { protect } from "../middleware/auth.js";
import {
  getDailyQuestion,
  submitDailyQuestionAnswer,
} from "../controllers/dailyQuestionController.js";

const router = express.Router();

router.get("/", protect, getDailyQuestion);
router.post("/", protect, submitDailyQuestionAnswer);

export default router;
