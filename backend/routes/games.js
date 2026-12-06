import express from "express";
import { protect } from "../middleware/auth.js";
import {
  createGameSession,
  handleGameAction,
  getLeaderboard,
} from "../controllers/gameController.js";

const router = express.Router();

router.get("/leaderboard", protect, getLeaderboard);
router.post("/", protect, createGameSession);
router.post("/:id/action", protect, handleGameAction);

export default router;
