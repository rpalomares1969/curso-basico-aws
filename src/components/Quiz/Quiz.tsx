import React, { useState, useCallback } from 'react';
import type { QuizProps } from './types';
import { calculateScore } from './scoring';
import QuizQuestion from './QuizQuestion';
import QuizSummary from './QuizSummary';
import styles from './quiz.module.css';

export default function Quiz({ questions, title }: QuizProps): React.ReactElement {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, string>>(new Map());
  const [isComplete, setIsComplete] = useState(false);

  const handleAnswer = useCallback(
    (questionId: string, selectedOptionId: string) => {
      setAnswers((prev) => {
        const next = new Map(prev);
        next.set(questionId, selectedOptionId);
        return next;
      });
    },
    []
  );

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsComplete(true);
    }
  }, [currentQuestionIndex, questions.length]);

  const handleRetry = useCallback(() => {
    setCurrentQuestionIndex(0);
    setAnswers(new Map());
    setIsComplete(false);
  }, []);

  if (questions.length === 0) {
    return (
      <div className={styles.quizContainer}>
        <p className={styles.emptyMessage}>
          No hay preguntas disponibles para este quiz
        </p>
      </div>
    );
  }

  if (isComplete) {
    const result = calculateScore(questions, answers);
    return (
      <div className={styles.quizContainer}>
        {title && <h2 className={styles.quizTitle}>{title}</h2>}
        <QuizSummary
          result={result}
          questions={questions}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className={styles.quizContainer}>
      {title && <h2 className={styles.quizTitle}>{title}</h2>}
      <QuizQuestion
        question={currentQuestion}
        onAnswer={handleAnswer}
        onNext={handleNext}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={questions.length}
      />
    </div>
  );
}
