import QuizzesDao from "./dao";
import QuizAttemptsDao from "../QuizAttempts/dao";
export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const attemptsDao = QuizAttemptsDao();
  const isFaculty = (req) => {
    const currentUser = req.session["currentUser"];
    return !!currentUser && currentUser.role !== "STUDENT";
  };
  const findQuizzesForCourse = async (req, res) => {
    const quizzes = await dao.findQuizzesForCourse(req.params.courseId);
    if (!isFaculty(req)) {
      res.json(quizzes.filter((quiz) => quiz.published));
      return;
    }
    res.json(quizzes);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz || (!isFaculty(req) && !quiz.published)) {
      res.status(404).json({ message: `Unable to find quiz ${req.params.quizId}` });
      return;
    }
    res.json(quiz);
  };
  const createQuizForCourse = async (req, res) => {
    if (!isFaculty(req)) {
      res.sendStatus(403);
      return;
    }
    const quiz = await dao.createQuiz({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    if (!isFaculty(req)) {
      res.sendStatus(403);
      return;
    }
    const { quizId } = req.params;
    await dao.updateQuiz(quizId, req.body);
    const quiz = await dao.findQuizById(quizId);
    if (!quiz) {
      res.status(404).json({ message: `Unable to update quiz ${quizId}` });
      return;
    }
    res.json(quiz);
  };
  const deleteQuiz = async (req, res) => {
    if (!isFaculty(req)) {
      res.sendStatus(403);
      return;
    }
    const { quizId } = req.params;
    await attemptsDao.deleteAttemptsForQuiz(quizId);
    const status = await dao.deleteQuiz(quizId);
    res.send(status);
  };
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
}
