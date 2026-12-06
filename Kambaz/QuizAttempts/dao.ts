import { v4 as uuidv4 } from "uuid";
import model from "./model";
export default function QuizAttemptsDao() {
  const findAttemptsForQuiz = (quizId, userId) =>
    model.find({ quiz: quizId, user: userId }).sort({ attemptNumber: 1 });
  const findAttemptsForUser = (userId) =>
    model.find({ user: userId }).sort({ submittedAt: 1 });
  const createAttempt = (attempt) =>
    model.create({ ...attempt, _id: uuidv4() });
  const deleteAttemptsForQuiz = (quizId) => model.deleteMany({ quiz: quizId });
  return {
    findAttemptsForQuiz,
    findAttemptsForUser,
    createAttempt,
    deleteAttemptsForQuiz,
  };
}
