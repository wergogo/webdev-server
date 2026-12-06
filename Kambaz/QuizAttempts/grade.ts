const normalize = (text) => String(text ?? "").trim().toLowerCase();

function isCorrect(question, answer) {
  if (question.type === "TRUE_FALSE") {
    return answer === String(question.correctAnswer);
  }
  if (question.type === "FILL_IN_BLANK") {
    return (
      normalize(answer) !== "" &&
      question.possibleAnswers.some(
        (possibleAnswer) => normalize(possibleAnswer) === normalize(answer),
      )
    );
  }
  return question.choices.some(
    (choice) => choice.correct && choice._id === answer,
  );
}

export default function gradeQuiz(quiz, answers) {
  const gradedAnswers = quiz.questions.map((question) => {
    const answer = String(answers[question._id] ?? "");
    const correct = isCorrect(question, answer);
    return {
      question: question._id,
      answer,
      correct,
      points: correct ? question.points : 0,
    };
  });
  return {
    answers: gradedAnswers,
    score: gradedAnswers.reduce((sum, graded) => sum + graded.points, 0),
    totalPoints: quiz.questions.reduce(
      (sum, question) => sum + question.points,
      0,
    ),
  };
}
