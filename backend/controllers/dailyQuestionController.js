import DailyQuestionAnswer from "../models/dailyQuestionAnswer.js";
import User from "../models/user.js";
import { getTodaysDailyQuestion } from "../utils/gamePrompts.js";

export const getDailyQuestion = async (req, res) => {
  try {
    const today = getTodaysDailyQuestion();
    const answers = await DailyQuestionAnswer.find({ dateKey: today.dateKey })
      .populate("user", "name avatarConfig avatarBorder nameplate badges statusIcon")
      .sort({ updatedAt: -1 });

    const myEntry = answers.find(
      (entry) => entry.user?._id?.toString() === req.user._id.toString()
    );

    res.json({
      dateKey: today.dateKey,
      questionId: today.id,
      questionText: today.prompt,
      myAnswer: myEntry ? myEntry.answer : "",
      answers,
    });
  } catch (error) {
    console.error("getDailyQuestion error:", error);
    res.status(500).json({ message: "Failed to load daily question" });
  }
};

export const submitDailyQuestionAnswer = async (req, res) => {
  try {
    const { answer } = req.body;
    if (!answer || !String(answer).trim()) {
      return res.status(400).json({ message: "Please write an answer first" });
    }

    const today = getTodaysDailyQuestion();
    const cleanAnswer = String(answer).trim().slice(0, 240);

    await DailyQuestionAnswer.findOneAndUpdate(
      { dateKey: today.dateKey, user: req.user._id },
      {
        dateKey: today.dateKey,
        questionId: today.id,
        questionText: today.prompt,
        user: req.user._id,
        answer: cleanAnswer,
      },
      { upsert: true, new: true }
    );

    // Reward playful convo-starter badge if not present
    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: {
        badges: "convo-starter",
        "gameStats.achievements": "daily-chatter",
      },
    });

    const answers = await DailyQuestionAnswer.find({ dateKey: today.dateKey })
      .populate("user", "name avatarConfig avatarBorder nameplate badges statusIcon")
      .sort({ updatedAt: -1 });

    res.json({
      dateKey: today.dateKey,
      questionId: today.id,
      questionText: today.prompt,
      myAnswer: cleanAnswer,
      answers,
    });
  } catch (error) {
    console.error("submitDailyQuestionAnswer error:", error);
    res.status(500).json({ message: "Failed to save daily answer" });
  }
};
