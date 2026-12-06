import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    question: String,
    answer: String,
    correct: Boolean,
    points: Number,
  },
  { _id: false },
);

const quizAttemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    attemptNumber: Number,
    answers: [answerSchema],
    score: Number,
    totalPoints: Number,
    submittedAt: { type: Date, default: Date.now },
  },
  { collection: "quizAttempts" },
);

export default quizAttemptSchema;
