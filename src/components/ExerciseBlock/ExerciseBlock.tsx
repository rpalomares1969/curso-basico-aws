import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import styles from './exerciseBlock.module.css';

export interface ExerciseStep {
  instruction: string;
  code?: string;
  language?: string;
  expectedOutcome?: string;
}

export interface ExerciseBlockProps {
  title: string;
  objective: string;
  steps: ExerciseStep[];
}

export default function ExerciseBlock({
  title,
  objective,
  steps,
}: ExerciseBlockProps): React.ReactElement {
  if (steps.length === 0) {
    return (
      <div className={styles.exerciseContainer}>
        <p className={styles.emptyMessage}>No hay ejercicios disponibles</p>
      </div>
    );
  }

  return (
    <div className={styles.exerciseContainer}>
      <h3 className={styles.exerciseTitle}>{title}</h3>
      <p className={styles.exerciseObjective}>
        <strong>Objetivo:</strong> {objective}
      </p>

      <ol className={styles.stepsList}>
        {steps.map((step, index) => (
          <li key={index} className={styles.step}>
            <p className={styles.stepInstruction}>{step.instruction}</p>

            {step.code && (
              <CodeBlock language={step.language || 'bash'}>
                {step.code}
              </CodeBlock>
            )}

            {step.expectedOutcome && (
              <div className={styles.expectedOutcome}>
                <span className={styles.outcomeLabel}>
                  ✅ Resultado esperado:
                </span>
                <p className={styles.outcomeText}>{step.expectedOutcome}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
