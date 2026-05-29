# Implementation Plan: AWS Basic Course

## Overview

This plan implements a Docusaurus 3.x-based AWS course web application with 10 modules + final project, interactive quiz components, video player, exercise blocks, and full Spanish localization. Tasks are ordered to establish the project foundation first, then build reusable components, then populate content, and finally wire everything together.

## Tasks

- [ ] 1. Initialize Docusaurus project and configure base settings
  - [x] 1.1 Create Docusaurus project with TypeScript and classic preset
    - Initialize project using `create-docusaurus` with TypeScript template
    - Configure `docusaurus.config.ts` with Spanish locale (`i18n.defaultLocale: 'es'`), site title "Curso Básico de AWS", tagline, and `docs.routeBasePath: 'curso'`
    - Configure `sidebars.js` with empty structure placeholder for 11 module categories
    - Verify project builds successfully with `npm run build`
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 1.2 Set up custom theme and global styles
    - Create `src/css/custom.css` with professional color scheme (AWS-inspired palette), proper contrast ratios (4.5:1 minimum), and base font size of 16px
    - Configure navbar with course title and sidebar link
    - Ensure responsive layout works on desktop, tablet, and mobile
    - _Requirements: 8.1, 8.3, 8.4, 10.3, 10.4_

  - [x] 1.3 Create landing page
    - Create `src/pages/index.tsx` with course title, description in Spanish, and call-to-action button linking to the first module
    - Style the landing page with consistent typography and spacing
    - _Requirements: 8.2, 1.3_

- [ ] 2. Implement Quiz component
  - [x] 2.1 Create Quiz types and scoring logic
    - Create `src/components/Quiz/types.ts` with `QuizQuestion`, `QuizOption`, `QuizProps`, `QuizState`, `QuizResult`, and `QuestionResult` interfaces
    - Create `src/components/Quiz/scoring.ts` with `calculateScore` pure function
    - Handle edge cases: empty questions array returns zero score, missing answers treated as incorrect
    - _Requirements: 4.5_

  - [ ]* 2.2 Write property test: Score calculation correctness (Property 1)
    - **Property 1: Score calculation correctness**
    - Create generators: `arbitraryQuizQuestion` (valid QuizQuestion with 2-6 options), `arbitraryQuizQuestions` (arrays of 1-20 questions), `arbitraryAnswerMap` (complete Map selecting random valid options)
    - Verify `totalQuestions` equals questions array length, `correctAnswers` equals count of matching answers, `score` equals `Math.round((correctAnswers / totalQuestions) * 100)`, and each `questionResults` entry correctly reports `isCorrect`
    - Use fast-check library with minimum 100 iterations
    - **Validates: Requirements 4.2, 4.5**

  - [ ]* 2.3 Write property test: Empty quiz produces zero score (Property 2)
    - **Property 2: Empty quiz produces zero score**
    - Verify that for an empty questions array, `calculateScore` returns `totalQuestions: 0`, `correctAnswers: 0`, `score: 0`, and empty `questionResults` array
    - **Validates: Requirements 4.5**

  - [ ]* 2.4 Write property test: Score bounds invariant (Property 3)
    - **Property 3: Score bounds invariant**
    - Verify that for any valid questions and answers, score is between 0 and 100 inclusive, and `correctAnswers` is between 0 and `totalQuestions` inclusive
    - **Validates: Requirements 4.5**

  - [x] 2.5 Implement QuizQuestion component
    - Create `src/components/Quiz/QuizQuestion.tsx` that renders question text, selectable option buttons, and feedback display after submission
    - Show correct/incorrect feedback immediately on answer submission
    - Display explanation text when answer is incorrect
    - Use semantic HTML and proper ARIA attributes for accessibility
    - _Requirements: 4.1, 4.2, 4.3, 10.1_

  - [x] 2.6 Implement QuizSummary component
    - Create `src/components/Quiz/QuizSummary.tsx` that displays final score percentage and per-question results breakdown
    - _Requirements: 4.5_

  - [x] 2.7 Implement Quiz orchestrator component
    - Create `src/components/Quiz/Quiz.tsx` that manages question progression, renders one question at a time, and transitions to QuizSummary when all questions are answered
    - Handle edge case: display "No hay preguntas disponibles para este quiz" for empty questions array
    - Create `src/components/Quiz/quiz.module.css` with component styles
    - _Requirements: 4.1, 4.2, 4.3, 4.5_

  - [ ]* 2.8 Write unit tests for Quiz components
    - Test QuizQuestion renders options and shows feedback on selection
    - Test QuizSummary displays correct score and results
    - Test Quiz orchestrator advances through questions and shows summary at end
    - Use Jest + React Testing Library
    - _Requirements: 4.1, 4.2, 4.3, 4.5_

- [ ] 3. Implement VideoPlayer component
  - [x] 3.1 Create VideoPlayer component
    - Create `src/components/VideoPlayer/VideoPlayer.tsx` with props: `url`, `title`, `aspectRatio`
    - Render responsive iframe when URL is provided, maintaining 16:9 aspect ratio via padding-bottom technique
    - Display placeholder message "Contenido de video próximamente" when URL is undefined or empty
    - Create `src/components/VideoPlayer/videoPlayer.module.css` with responsive styles
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [ ]* 3.2 Write unit tests for VideoPlayer component
    - Test iframe renders with correct URL when provided
    - Test placeholder message displays when URL is missing
    - Test aspect ratio class is applied correctly
    - _Requirements: 5.1, 5.3, 5.4_

- [ ] 4. Implement ExerciseBlock component
  - [x] 4.1 Create ExerciseBlock component
    - Create `src/components/ExerciseBlock/ExerciseBlock.tsx` with props: `title`, `objective`, `steps`
    - Render numbered steps with instruction text
    - Embed Docusaurus `CodeBlock` component for steps with code (with syntax highlighting and copy-to-clipboard)
    - Display expected outcomes in admonition-style callouts
    - Default to `bash` language when `language` property is missing
    - Create `src/components/ExerciseBlock/exerciseBlock.module.css`
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [ ]* 4.2 Write unit tests for ExerciseBlock component
    - Test numbered steps render correctly
    - Test CodeBlock renders for steps with code
    - Test steps without code render instruction only
    - Test expected outcomes display
    - _Requirements: 6.1, 6.2, 6.3_

- [ ] 5. Checkpoint - Ensure all component tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Create Module 1 content: Introducción a Cloud y AWS
  - [x] 6.1 Create Module 1 theoretical content and structure
    - Create `docs/01-introduccion-cloud-aws/index.mdx` with theoretical content about cloud computing concepts, AWS overview, service models (IaaS, PaaS, SaaS), and AWS global infrastructure
    - Include proper headings, paragraphs, and bullet points in Spanish
    - Embed VideoPlayer and Quiz components
    - Add links to official AWS documentation as additional resources
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 6.2 Create Module 1 quiz data and exercises
    - Create `docs/01-introduccion-cloud-aws/quiz-data.ts` with minimum 5 questions about cloud and AWS fundamentals
    - Create `docs/01-introduccion-cloud-aws/ejercicios.mdx` with practical exercises (creating AWS account, exploring console) using ExerciseBlock component
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 7. Create Module 2 content: IAM
  - [x] 7.1 Create Module 2 theoretical content
    - Create `docs/02-iam/index.mdx` with content about IAM users, groups, roles, policies, and best practices
    - Embed VideoPlayer and Quiz components
    - Add links to AWS IAM documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 7.2 Create Module 2 quiz data and exercises
    - Create `docs/02-iam/quiz-data.ts` with minimum 5 questions about IAM
    - Create `docs/02-iam/ejercicios.mdx` with exercises for creating users, groups, and policies using AWS CLI
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 8. Create Module 3 content: EC2
  - [x] 8.1 Create Module 3 theoretical content
    - Create `docs/03-ec2/index.mdx` with content about EC2 instances, AMIs, instance types, security groups, and key pairs
    - Embed VideoPlayer and Quiz components
    - Add links to AWS EC2 documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 8.2 Create Module 3 quiz data and exercises
    - Create `docs/03-ec2/quiz-data.ts` with minimum 5 questions about EC2
    - Create `docs/03-ec2/ejercicios.mdx` with exercises for launching instances, connecting via SSH, and configuring security groups
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 9. Create Module 4 content: S3
  - [x] 9.1 Create Module 4 theoretical content
    - Create `docs/04-s3/index.mdx` with content about S3 buckets, objects, storage classes, versioning, and lifecycle policies
    - Embed VideoPlayer and Quiz components
    - Add links to AWS S3 documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 9.2 Create Module 4 quiz data and exercises
    - Create `docs/04-s3/quiz-data.ts` with minimum 5 questions about S3
    - Create `docs/04-s3/ejercicios.mdx` with exercises for creating buckets, uploading objects, and configuring policies
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 10. Create Module 5 content: VPC
  - [x] 10.1 Create Module 5 theoretical content
    - Create `docs/05-vpc/index.mdx` with content about VPCs, subnets, route tables, internet gateways, and NACLs
    - Embed VideoPlayer and Quiz components
    - Add links to AWS VPC documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 10.2 Create Module 5 quiz data and exercises
    - Create `docs/05-vpc/quiz-data.ts` with minimum 5 questions about VPC
    - Create `docs/05-vpc/ejercicios.mdx` with exercises for creating VPCs, subnets, and configuring routing
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 11. Checkpoint - Verify modules 1-5 build correctly
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 12. Create Module 6 content: RDS y DynamoDB
  - [x] 12.1 Create Module 6 theoretical content
    - Create `docs/06-rds-dynamodb/index.mdx` with content about RDS (relational databases), DynamoDB (NoSQL), use cases, and comparison
    - Embed VideoPlayer and Quiz components
    - Add links to AWS database documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 12.2 Create Module 6 quiz data and exercises
    - Create `docs/06-rds-dynamodb/quiz-data.ts` with minimum 5 questions about RDS and DynamoDB
    - Create `docs/06-rds-dynamodb/ejercicios.mdx` with exercises for creating database instances and tables
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 13. Create Module 7 content: Lambda y Serverless
  - [x] 13.1 Create Module 7 theoretical content
    - Create `docs/07-lambda-serverless/index.mdx` with content about Lambda functions, event-driven architecture, API Gateway, and serverless patterns
    - Embed VideoPlayer and Quiz components
    - Add links to AWS Lambda documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 13.2 Create Module 7 quiz data and exercises
    - Create `docs/07-lambda-serverless/quiz-data.ts` with minimum 5 questions about Lambda and serverless
    - Create `docs/07-lambda-serverless/ejercicios.mdx` with exercises for creating and deploying Lambda functions
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 14. Create Module 8 content: CloudWatch y Monitoreo
  - [x] 14.1 Create Module 8 theoretical content
    - Create `docs/08-cloudwatch-monitoreo/index.mdx` with content about CloudWatch metrics, alarms, logs, and dashboards
    - Embed VideoPlayer and Quiz components
    - Add links to AWS CloudWatch documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 14.2 Create Module 8 quiz data and exercises
    - Create `docs/08-cloudwatch-monitoreo/quiz-data.ts` with minimum 5 questions about CloudWatch
    - Create `docs/08-cloudwatch-monitoreo/ejercicios.mdx` with exercises for setting up alarms and dashboards
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 15. Create Module 9 content: Seguridad y Buenas Prácticas
  - [x] 15.1 Create Module 9 theoretical content
    - Create `docs/09-seguridad-buenas-practicas/index.mdx` with content about AWS security best practices, shared responsibility model, encryption, and compliance
    - Embed VideoPlayer and Quiz components
    - Add links to AWS security documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 15.2 Create Module 9 quiz data and exercises
    - Create `docs/09-seguridad-buenas-practicas/quiz-data.ts` with minimum 5 questions about security
    - Create `docs/09-seguridad-buenas-practicas/ejercicios.mdx` with exercises for configuring encryption and security policies
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 16. Create Module 10 content: Costos y Facturación
  - [x] 16.1 Create Module 10 theoretical content
    - Create `docs/10-costos-facturacion/index.mdx` with content about AWS pricing models, Cost Explorer, budgets, and cost optimization strategies
    - Embed VideoPlayer and Quiz components
    - Add links to AWS billing documentation
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3_

  - [x] 16.2 Create Module 10 quiz data and exercises
    - Create `docs/10-costos-facturacion/quiz-data.ts` with minimum 5 questions about costs and billing
    - Create `docs/10-costos-facturacion/ejercicios.mdx` with exercises for setting up budgets and analyzing costs
    - _Requirements: 4.4, 6.1, 6.2, 6.3_

- [ ] 17. Create Final Project content
  - [x] 17.1 Create Final Project module
    - Create `docs/11-proyecto-final/index.mdx` with complete project description integrating services from modules 1-10
    - Include architecture overview, step-by-step implementation guide, all necessary CLI commands and CloudFormation/configuration files
    - Define expected deliverables and success criteria for self-evaluation
    - Use ExerciseBlock components for implementation steps
    - _Requirements: 9.1, 9.2, 9.3, 9.4_

- [ ] 18. Configure sidebar and navigation
  - [x] 18.1 Complete sidebar configuration
    - Update `sidebars.js` with all 11 module categories in correct sequential order
    - Each category includes `index` and `ejercicios` pages (except Final Project which has only `index`)
    - Verify previous/next pagination links work between all pages
    - Verify sidebar highlights current active page
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [ ] 19. Accessibility and final polish
  - [x] 19.1 Ensure accessibility compliance
    - Verify all images/diagrams have alt text descriptions
    - Verify proper heading hierarchy (h1 → h2 → h3) across all MDX files
    - Verify semantic HTML elements are used in all custom components
    - Verify color contrast ratios meet 4.5:1 minimum in custom CSS
    - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [ ] 20. Final checkpoint - Full build verification
  - Ensure `npm run build` completes without errors, all tests pass, and TypeScript type checking passes with `npx tsc --noEmit`. Ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate the `calculateScore` pure function using fast-check
- Unit tests validate component rendering and interaction behaviors
- All content must be written in Spanish
- The design specifies TypeScript for all components and quiz data files
