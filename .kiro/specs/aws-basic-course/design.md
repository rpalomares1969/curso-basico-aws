# Design Document: AWS Basic Course

## Overview

This document describes the technical design for the AWS Basic Course web application. The application is a Docusaurus-based static site that delivers a structured 10-module AWS learning path plus a final integrative project, entirely in Spanish. It features custom React components for interactive quizzes and video playback, practical exercises with syntax-highlighted code blocks, and a sequential navigation system.

The architecture leverages Docusaurus's built-in documentation features (sidebar, MDX support, theming) and extends them with custom React components for interactivity. Content is authored in MDX files organized by module folders, while reusable components handle quiz logic, video embedding, and exercise presentation.

### Key Design Decisions

1. **Docusaurus Docs Plugin** as the primary content driver — provides sidebar generation, pagination, and MDX support out of the box.
2. **MDX for content pages** — allows embedding React components directly in course content without separate page templates.
3. **Client-side only state for quizzes** — no backend needed; quiz state lives in component state with optional localStorage persistence for score tracking.
4. **CSS Modules + Docusaurus theming** for styling — maintains consistency with Docusaurus conventions while allowing component-level customization.

## Architecture

### High-Level Architecture

```mermaid
graph TD
    A[Docusaurus Static Site] --> B[Docs Plugin - Course Content]
    A --> C[Pages Plugin - Landing Page]
    A --> D[Theme - Custom Styling]
    
    B --> E[MDX Module Pages]
    E --> F[Quiz Component]
    E --> G[VideoPlayer Component]
    E --> H[Exercise Section with Code Blocks]
    
    B --> I[Sidebar Configuration]
    I --> J[Sequential Module Navigation]
    
    A --> K[Static Assets]
    K --> L[Images/Diagrams]
```

### Project Structure

```
aws-basic-course/
├── docusaurus.config.js          # Main configuration (Spanish locale, metadata)
├── sidebars.js                   # Sidebar structure defining module order
├── package.json
├── src/
│   ├── components/
│   │   ├── Quiz/
│   │   │   ├── Quiz.tsx          # Main quiz orchestrator
│   │   │   ├── QuizQuestion.tsx  # Individual question renderer
│   │   │   ├── QuizSummary.tsx   # Final score display
│   │   │   ├── quiz.module.css
│   │   │   └── types.ts         # Quiz data types
│   │   ├── VideoPlayer/
│   │   │   ├── VideoPlayer.tsx
│   │   │   └── videoPlayer.module.css
│   │   └── ExerciseBlock/
│   │       ├── ExerciseBlock.tsx
│   │       └── exerciseBlock.module.css
│   ├── css/
│   │   └── custom.css            # Global theme overrides
│   └── pages/
│       └── index.tsx             # Landing page
├── docs/
│   ├── 01-introduccion-cloud-aws/
│   │   ├── index.mdx            # Main theoretical content
│   │   ├── ejercicios.mdx       # Practical exercises
│   │   └── quiz-data.ts         # Quiz questions for this module
│   ├── 02-iam/
│   ├── 03-ec2/
│   ├── 04-s3/
│   ├── 05-vpc/
│   ├── 06-rds-dynamodb/
│   ├── 07-lambda-serverless/
│   ├── 08-cloudwatch-monitoreo/
│   ├── 09-seguridad-buenas-practicas/
│   ├── 10-costos-facturacion/
│   └── 11-proyecto-final/
└── static/
    └── img/
```

### Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Docusaurus 3.x | Documentation-oriented, React support, MDX, built-in navigation |
| Language | TypeScript | Type safety for components and quiz data |
| Styling | CSS Modules + Docusaurus theme | Scoped styles, theme consistency |
| Content | MDX | Markdown with embedded React components |
| Build | Docusaurus CLI (Webpack) | Standard Docusaurus toolchain |
| Deployment | Static hosting (GitHub Pages/Netlify/Vercel) | No server required |

## Components and Interfaces

### Quiz Component

The Quiz component is the primary interactive element. It manages question progression, answer validation, feedback display, and score calculation.

```typescript
// src/components/Quiz/types.ts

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
  answers: Map<string, string>;  // questionId -> selectedOptionId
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
```

**Component Hierarchy:**

```mermaid
graph TD
    A[Quiz] --> B[QuizQuestion]
    A --> C[QuizSummary]
    B --> D[Option Buttons]
    B --> E[Feedback Display]
    C --> F[Score Display]
    C --> G[Results Breakdown]
```

**Key Behaviors:**
- `Quiz` renders one question at a time, advancing on submission
- `QuizQuestion` displays the question text, options, and feedback after submission
- `QuizSummary` shows final score and per-question results when all questions are answered
- Score calculation: `(correctAnswers / totalQuestions) * 100`

### VideoPlayer Component

```typescript
// src/components/VideoPlayer/VideoPlayer.tsx

export interface VideoPlayerProps {
  url?: string;
  title: string;
  aspectRatio?: '16:9' | '4:3';
}
```

**Key Behaviors:**
- Renders a responsive iframe when `url` is provided
- Displays a placeholder message ("Contenido de video próximamente") when `url` is undefined or empty
- Maintains 16:9 aspect ratio using the padding-bottom technique (`padding-bottom: 56.25%`)
- Supports YouTube, Vimeo, and direct video URLs

### ExerciseBlock Component

```typescript
// src/components/ExerciseBlock/ExerciseBlock.tsx

export interface ExerciseBlockProps {
  title: string;
  objective: string;
  steps: ExerciseStep[];
}

export interface ExerciseStep {
  instruction: string;
  code?: string;
  language?: string;
  expectedOutcome?: string;
}
```

**Key Behaviors:**
- Renders a visually distinct section with numbered steps
- Embeds Docusaurus `CodeBlock` components with syntax highlighting and copy-to-clipboard
- Displays expected outcomes in a callout/admonition style

### Navigation System

The navigation system relies entirely on Docusaurus built-in features:

- **Sidebar**: Configured in `sidebars.js` with explicit ordering of modules
- **Pagination**: Docusaurus automatically generates previous/next links at page bottom
- **Active indicator**: Docusaurus sidebar highlights the current page

```javascript
// sidebars.js
const sidebars = {
  courseSidebar: [
    {
      type: 'category',
      label: 'Módulo 1: Introducción a Cloud y AWS',
      items: ['01-introduccion-cloud-aws/index', '01-introduccion-cloud-aws/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 2: IAM',
      items: ['02-iam/index', '02-iam/ejercicios'],
    },
    // ... modules 3-10
    {
      type: 'category',
      label: 'Proyecto Final',
      items: ['11-proyecto-final/index'],
    },
  ],
};
```

## Data Models

### Quiz Data Model

Each module has a quiz data file exporting an array of questions:

```typescript
// docs/01-introduccion-cloud-aws/quiz-data.ts
import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: '¿Qué es la computación en la nube?',
    options: [
      { id: 'a', text: 'Un tipo de hardware específico' },
      { id: 'b', text: 'La entrega de recursos de TI bajo demanda a través de Internet' },
      { id: 'c', text: 'Un sistema operativo' },
      { id: 'd', text: 'Una red local de computadoras' },
    ],
    correctOptionId: 'b',
    explanation: 'La computación en la nube es la entrega de recursos de TI (como servidores, almacenamiento y bases de datos) bajo demanda a través de Internet con un modelo de pago por uso.',
  },
  // ... minimum 5 questions per module
];
```

### Module Content Structure

Each module follows a consistent MDX structure:

```mdx
---
sidebar_position: 1
title: "Introducción a Cloud y AWS"
description: "Conceptos fundamentales de computación en la nube y Amazon Web Services"
---

# Introducción a Cloud y AWS

## Objetivos del Módulo
- Comprender qué es la computación en la nube
- ...

## Contenido Teórico
...

## Video
<VideoPlayer url="https://..." title="Introducción a AWS" />

## Quiz
<Quiz questions={quizQuestions} title="Quiz: Introducción a Cloud y AWS" />

## Recursos Adicionales
- [Documentación oficial de AWS](https://docs.aws.amazon.com/)
```

### Docusaurus Configuration

```javascript
// docusaurus.config.js - key settings
const config = {
  title: 'Curso Básico de AWS',
  tagline: 'Aprende Amazon Web Services desde cero',
  url: 'https://your-domain.com',
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },
  presets: [
    ['classic', {
      docs: {
        sidebarPath: './sidebars.js',
        routeBasePath: 'curso',
      },
    }],
  ],
  themeConfig: {
    navbar: {
      title: 'Curso AWS Básico',
      items: [
        { type: 'docSidebar', sidebarId: 'courseSidebar', position: 'left', label: 'Curso' },
      ],
    },
  },
};
```

### Score Calculation Logic

The quiz scoring is a pure function suitable for isolated testing:

```typescript
// src/components/Quiz/scoring.ts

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
    score: questions.length > 0 ? Math.round((correctAnswers / questions.length) * 100) : 0,
    questionResults,
  };
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Score calculation correctness

*For any* valid array of QuizQuestion objects and *for any* complete mapping of answers (one answer per question), the `calculateScore` function SHALL return a QuizResult where:
- `totalQuestions` equals the length of the questions array
- `correctAnswers` equals the count of answers where `selectedOptionId === question.correctOptionId`
- `score` equals `Math.round((correctAnswers / totalQuestions) * 100)`
- Each entry in `questionResults` correctly reports `isCorrect` based on whether the selected option matches the correct option

**Validates: Requirements 4.2, 4.5**

### Property 2: Empty quiz produces zero score

*For any* empty questions array, the `calculateScore` function SHALL return a QuizResult with `totalQuestions: 0`, `correctAnswers: 0`, `score: 0`, and an empty `questionResults` array.

**Validates: Requirements 4.5**

### Property 3: Score bounds invariant

*For any* valid array of QuizQuestion objects and *for any* complete mapping of answers, the `calculateScore` function SHALL return a score between 0 and 100 inclusive, and `correctAnswers` SHALL be between 0 and `totalQuestions` inclusive.

**Validates: Requirements 4.5**

## Error Handling

### Quiz Component

| Scenario | Handling |
|----------|----------|
| Empty questions array passed to Quiz | Display message: "No hay preguntas disponibles para este quiz" |
| Question with no options | Skip the question, log warning to console |
| Question with missing correctOptionId | Mark as always incorrect, display generic feedback |
| All questions answered | Transition to QuizSummary view |

### VideoPlayer Component

| Scenario | Handling |
|----------|----------|
| `url` prop is undefined, null, or empty string | Render placeholder: "Contenido de video próximamente" |
| Invalid URL format | Render iframe (browser handles the error) with fallback message on load failure |
| Iframe fails to load | Display error message via `onError` handler |

### ExerciseBlock Component

| Scenario | Handling |
|----------|----------|
| Empty steps array | Display message: "No hay ejercicios disponibles" |
| Step without code property | Render instruction text only, no CodeBlock |
| Missing language property on code step | Default to `bash` for syntax highlighting |

### Build and Content Errors

| Scenario | Handling |
|----------|----------|
| MDX file has invalid syntax | Docusaurus build fails with descriptive error pointing to file/line |
| Missing quiz-data import | TypeScript compilation error caught at build time |
| Broken internal links | Docusaurus broken links checker reports during build |

## Testing Strategy

### Unit Tests (Example-Based)

Unit tests verify specific behaviors with concrete examples:

- **Quiz Component**: Renders correct number of questions, shows feedback on answer selection, displays explanation for incorrect answers, shows summary after completion
- **VideoPlayer Component**: Renders iframe when URL provided, shows placeholder when URL missing, applies correct aspect ratio class
- **ExerciseBlock Component**: Renders numbered steps, includes CodeBlock for steps with code, shows expected outcomes
- **Score Calculation**: Specific examples (all correct → 100%, all wrong → 0%, mixed results)

**Framework**: Jest + React Testing Library (included with Docusaurus)

### Property-Based Tests

Property-based tests verify universal properties across randomly generated inputs:

- **Library**: fast-check (TypeScript property-based testing library)
- **Minimum iterations**: 100 per property
- **Target**: `calculateScore` function (pure function, clear input/output, large input space)

Each property test references its design document property:
- `Feature: aws-basic-course, Property 1: Score calculation correctness`
- `Feature: aws-basic-course, Property 2: Empty quiz produces zero score`
- `Feature: aws-basic-course, Property 3: Score bounds invariant`

**Generators needed:**
- `arbitraryQuizQuestion`: Generates valid QuizQuestion objects with 2-6 options and a valid correctOptionId
- `arbitraryQuizQuestions`: Generates arrays of 1-20 QuizQuestion objects
- `arbitraryAnswerMap`: Given a questions array, generates a complete Map of answers (selecting random options)

### Integration Tests

- **Build verification**: `docusaurus build` completes without errors
- **Sidebar structure**: All 11 modules appear in correct order
- **Content validation**: Each module folder contains required files (index.mdx, quiz-data.ts)

### Accessibility Testing

- **Automated**: axe-core integration for WCAG AA compliance checks
- **Manual**: Screen reader testing for navigation flow and quiz interaction
- **Color contrast**: Verified against theme CSS variables

### Test Execution

```bash
# Unit and property tests
npm test

# Build verification
npm run build

# Type checking
npx tsc --noEmit
```
