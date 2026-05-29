export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizProps {
  questions: QuizQuestion[];
  title?: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: Map<string, string>; // questionId -> selectedOptionId
  showFeedback: boolean;
  isComplete: boolean;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  score: number; // percentage 0-100
  questionResults: QuestionResult[];
}

export interface QuestionResult {
  questionId: string;
  selectedOptionId: string;
  correctOptionId: string;
  isCorrect: boolean;
}
