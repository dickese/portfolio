---
title: VitaLoom
subtitle: Personalized health and wellness tracking application
summary: A collaborative application for sleep and water tracking with privacy-aware AI assistance. I owned my assigned feature implementations from requirements through delivery.
organization: https://github.com/vitaloom
featured: false
duration: September – November 2026
teamSize: 2
projectType: Collaborative academic project
role: Software Developer
tags:
  - Sleep and water tracking
  - Retrieval-augmented generation
  - Native tool calling
  - Data privacy
context: >-
  VitaLoom brings together personal health tracking, statistical insights, and AI assistance.
  Work on the two-person academic team included sleep and hydration workflows and personalized
  assistant features.
contributions:
  - title: Sleep and water tracking
    description: >-
      Independently developed assigned tracking features with attention to health-log retrieval,
      time-aware processing, and aggregation.
  - title: AI assistant
    description: >-
      Developed FAQ assistance using retrieval-augmented generation and native tool calling to
      support personalized responses based on authorized user data.
  - title: Data privacy
    description: >-
      Incorporated consent, backend authorization, and domain-level checks into personalized
      access to health information.
flows:
  - label: Privacy-aware AI assistance
    steps:
      - User request
      - Consent and backend authorization
      - Gemini and Spring AI
      - Approved FAQ retrieval or authorized tools
      - Evidence and domain checks
      - Response
stack:
  - Java
  - Spring Boot
  - Spring AI
  - React Native
  - Expo
  - MongoDB
  - Redis
  - Gemini
  - Docker
sections:
  - id: sleep-tracking
    title: Sleep tracking and journal
    paragraphs:
      - >-
        Sleep workflows retrieve and process health logs with time-aware handling. The project
        separates raw records from aggregate read models for statistical insights.
      - >-
        The UI concepts show how a sleep overview and date-grouped journal can present
        sample records and goal progress.
    images:
      - sleep-tracking
      - sleep-journal
  - id: water-tracking
    title: Water tracking and progress
    paragraphs:
      - >-
        Water workflows support intake logging, retrieval, daily summaries, and weekly aggregation.
        The UI concepts show an example of how the app could present these summaries.
    images:
      - water-tracking
      - water-progress
  - id: ai-assistant
    title: AI assistance with controlled data access
    paragraphs:
      - >-
        The assistant combines retrieval-augmented FAQ responses with native tool calling for
        personalized requests. Approved FAQ material can inform answers, while personal data is
        accessed only through authorized backend tools.
      - >-
        Consent, backend authorization, and domain-level validation govern data access.
        Gemini requests a tool while the backend checks permission and validates the request.
    diagram: flow
sources:
  - label: Backend repository
    href: https://github.com/vitaloom/vitaloom-backend
  - label: Mobile repository
    href: https://github.com/vitaloom/vitaloom-frontend
  - label: Aggregate read models
    href: https://github.com/vitaloom/vitaloom-backend/blob/main/docs/architecture/decisions/ADR-001-statistics-owns-aggregate-read-models.md
  - label: Native tool calling
    href: https://github.com/vitaloom/vitaloom-backend/blob/main/docs/architecture/decisions/ADR-002-assistant-native-tool-calling.md
perspective: >-
  VitaLoom let me build assigned features across health-data workflows and AI assistance while
  keeping personalization within explicit consent and backend authorization boundaries.
demo:
  duration: 3 min 20 sec
  summary: A product walkthrough with chapters for my Sleep, Water, and AI Assistant work. Account setup, Steps, and Heart Rate provide broader team project context.
  chapters:
    - label: Sleep Tracking
      seconds: 90
      description: The app opens Sleep Tracking, records a sleep interval, and shows the resulting entry and summary.
    - label: Water Tracking
      seconds: 147
      description: The app adds water intake and displays daily progress and weekly trends.
    - label: AI-powered Health Chat
      seconds: 165
      description: The assistant answers wellness questions in the example account.
    - label: AI That Takes Action
      seconds: 195
      description: The assistant shows a water-log action and reports its result in the chat.
---
