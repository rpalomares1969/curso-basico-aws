import type { QuizQuestion, QuizResult, QuestionResult } from './types';

export function calculateScore(
  questions: QuizQuestion[],
  answers: Map<string, string>
): QuizResult {
  const questionResults: QuestionResult[] = questions.map((q) => ({
    questionId: q.id,
    selectedOptionId: answers.get(q.id) ?? '',
    correctOptionId: q.correctOptionId,
    isCorrect: answers.get(q.id) === q.correctOptionId,
  }));

  const correctAnswers = questionResults.filter((r) => r.isCorrect).length;

  return {
    totalQuestions: questions.length,
    correctAnswers,
    score:
      questions.length > 0
        ? Math.round((correctAnswers / questions.length) * 100)
        : 0,
    questionResults,
  };
}
