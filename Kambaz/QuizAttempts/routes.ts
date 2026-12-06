import QuizAttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";
import gradeQuiz from "./grade";
export default function QuizAttemptRoutes(app) {
  const dao = QuizAttemptsDao();
  const quizzesDao = QuizzesDao();
  const findMyAttemptsForQuiz = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForQuiz(
      req.params.quizId,
      currentUser._id,
    );
    res.json(attempts);
  };
  const findMyAttempts = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForUser(currentUser._id);
    res.json(attempts);
  };
  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: `Unable to find quiz ${req.params.quizId}` });
      return;
    }
    const graded = gradeQuiz(quiz, req.body.answers ?? {});
    if (currentUser.role !== "STUDENT") {
      res.json({ ...graded, quiz: quiz._id, submittedAt: new Date() });
      return;
    }
    const previousAttempts = await dao.findAttemptsForQuiz(
      quiz._id,
      currentUser._id,
    );
    const allowedAttempts = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (!quiz.published || previousAttempts.length >= allowedAttempts) {
      res.status(403).json({ message: "You can not take this quiz again" });
      return;
    }
    const attempt = await dao.createAttempt({
      ...graded,
      quiz: quiz._id,
      user: currentUser._id,
      attemptNumber: previousAttempts.length + 1,
    });
    res.json(attempt);
  };
  app.get("/api/quizzes/:quizId/attempts", findMyAttemptsForQuiz);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/users/current/attempts", findMyAttempts);
}
