import React from 'react';
import type { QuizResult, QuizQuestion } from './types';
import styles from './QuizSummary.module.css';

export interface QuizSummaryProps {
  result: QuizResult;
  questions: QuizQuestion[];
  onRetry?: () => void;
}

export default function QuizSummary({
  result,
  questions,
  onRetry,
}: QuizSummaryProps): React.ReactElement {
  const questionsById = new Map(questions.map((q) => [q.id, q]));

  return (
    <section
      className={styles.summaryContainer}
      aria-labelledby="quiz-summary-title"
      role="region"
    >
      <div className={styles.scoreSection}>
        <h2 id="quiz-summary-title" className={styles.scoreTitle}>
          Resultado del Quiz
        </h2>
        <p className={styles.scoreValue} aria-label={`Tu puntuación: ${result.score}%`}>
          {result.score}%
        </p>
        <p className={styles.scoreDetail}>
          {result.correctAnswers} de {result.totalQuestions} respuestas correctas
        </p>
      </div>

      <h3 className={styles.breakdownTitle}>Desglose por pregunta</h3>

      <ol className={styles.resultsList} aria-label="Resultados por pregunta">
        {result.questionResults.map((qr, index) => {
          const question = questionsById.get(qr.questionId);
          const questionText = question?.question ?? `Pregunta ${index + 1}`;

          return (
            <li
              key={qr.questionId}
              className={`${styles.resultItem} ${qr.isCorrect ? styles.resultCorrect : styles.resultIncorrect}`}
              aria-label={`Pregunta ${index + 1}: ${qr.isCorrect ? 'Correcta' : 'Incorrecta'}`}
            >
              <span className={styles.resultIcon} aria-hidden="true">
                {qr.isCorrect ? '✓' : '✗'}
              </span>
              <span className={styles.resultText}>{questionText}</span>
            </li>
          );
        })}
      </ol>

      {onRetry && (
        <button
          type="button"
          className={styles.retryButton}
          onClick={onRetry}
          aria-label="Reintentar quiz"
        >
          Reintentar
        </button>
      )}
    </section>
  );
}
