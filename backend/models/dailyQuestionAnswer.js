import mongoose from "mongoose";

const dailyQuestionAnswerSchema = new mongoose.Schema(
  {
    dateKey: {
      type: String,
      required: true,
      index: true,
    },
    questionId: {
      type: Number,
      required: true,
    },
    questionText: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    answer: {
      type: String,
      required: true,
      trim: true,
      maxlength: 240,
    },
  },
  { timestamps: true }
);

dailyQuestionAnswerSchema.index({ dateKey: 1, user: 1 }, { unique: true });

const DailyQuestionAnswer = mongoose.model(
  "DailyQuestionAnswer",
  dailyQuestionAnswerSchema
);
export default DailyQuestionAnswer;
