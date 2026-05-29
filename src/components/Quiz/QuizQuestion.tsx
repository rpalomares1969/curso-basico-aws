import React, { useState } from 'react';
import type { QuizQuestion as QuizQuestionType } from './types';
import styles from './QuizQuestion.module.css';

export interface QuizQuestionProps {
  question: QuizQuestionType;
  onAnswer: (questionId: string, selectedOptionId: string) => void;
  onNext?: () => void;
  questionNumber: number;
  totalQuestions: number;
}

export default function QuizQuestion({
  question,
  onAnswer,
  onNext,
  questionNumber,
  totalQuestions,
}: QuizQuestionProps): React.ReactElement {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const isCorrect = selectedOptionId === question.correctOptionId;

  function handleOptionClick(optionId: string): void {
    if (hasAnswered) return;
    setSelectedOptionId(optionId);
    setHasAnswered(true);
    onAnswer(question.id, optionId);
  }

  function getOptionClassName(optionId: string): string {
    const classes = [styles.optionButton];
    if (hasAnswered) {
      if (optionId === question.correctOptionId) {
        classes.push(styles.optionCorrect);
      } else if (optionId === selectedOptionId) {
        classes.push(styles.optionIncorrect);
      }
    }
    return classes.join(' ');
  }

  function getOptionAriaLabel(optionId: string, text: string): string {
    if (!hasAnswered) return text;
    if (optionId === question.correctOptionId) {
      return `${text} — Respuesta correcta`;
    }
    if (optionId === selectedOptionId) {
      return `${text} — Respuesta incorrecta`;
    }
    return text;
  }

  return (
    <section
      className={styles.questionContainer}
      aria-labelledby={`question-${question.id}`}
    >
      <header className={styles.questionHeader}>
        <span className={styles.questionNumber}>
          Pregunta {questionNumber} de {totalQuestions}
        </span>
      </header>

      <h3 id={`question-${question.id}`} className={styles.questionText}>
        {question.question}
      </h3>

      <ul className={styles.optionsList} role="list" aria-label="Opciones de respuesta">
        {question.options.map((option) => (
          <li key={option.id}>
            <button
              type="button"
              className={getOptionClassName(option.id)}
              onClick={() => handleOptionClick(option.id)}
              disabled={hasAnswered}
              aria-label={getOptionAriaLabel(option.id, option.text)}
              aria-pressed={selectedOptionId === option.id}
            >
              {option.text}
            </button>
          </li>
        ))}
      </ul>

      {hasAnswered && (
        <div
          className={`${styles.feedback} ${isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect}`}
          role="alert"
          aria-live="polite"
        >
          {isCorrect ? (
            <p>✓ ¡Correcto!</p>
          ) : (
            <>
              <p>✗ Incorrecto</p>
              <p className={styles.explanation}>{question.explanation}</p>
            </>
          )}
        </div>
      )}

      {hasAnswered && onNext && (
        <button
          type="button"
          className={styles.nextButton}
          onClick={onNext}
          aria-label="Siguiente pregunta"
        >
          Siguiente
        </button>
      )}
    </section>
  );
}
