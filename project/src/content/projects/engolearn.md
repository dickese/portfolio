---
title: EngoLearn
subtitle: AI-powered English learning platform
summary: A collaborative learning platform for CEFR-aligned study and real-time AI speaking practice. I owned the Speaking AI feature end to end and supported the team’s technical coordination.
organization: https://github.com/engolearn-platform
featured: true
duration: September – December 2026
teamSize: 5
projectType: Collaborative academic project
role: Software Developer & Technical Coordinator
tags:
  - Real-time AI speaking
  - Speech assessment
  - Authentication and authorization
  - Versioned topic management
context: >-
  EngoLearn connects structured English-learning content and proficiency assessment with
  scenario-based speaking practice. The five-person academic team developed a Spring Boot and
  MongoDB backend alongside a React and TypeScript frontend.
contributions:
  - title: Speaking AI ownership
    description: >-
      Independently carried the feature from refining learning requirements and shaping the
      technical concept through implementation and integration support.
  - title: Team technical coordination
    description: >-
      Supported the team leader with progress tracking, requirement refinement, technical ideation,
      and helping teammates work through implementation challenges.
  - title: Speech assessment
    description: >-
      Contributed to acoustic speech assessment and post-session language assessment using recorded
      audio and conversation evidence.
  - title: Authentication and authorization
    description: >-
      Contributed to identity and access controls, including role checks, resource ownership, and
      business eligibility.
  - title: Versioned topic management
    description: >-
      Contributed to versioned learning content with controlled revisions, concurrency checks, and
      publication workflows.
highlights:
  - title: Responsive conversation with retained evidence
    description: >-
      Ticket-based WebSocket sessions carry speech turns. Topic context, memory, and recent
      exchanges inform the response. If speech synthesis fails, the committed text remains
      available. Bounded workers and a semaphore limit concurrent processing, and durable
      turn records support recovery and settlement.
  - title: Distinct acoustic and language assessments
    description: >-
      Azure Speech assesses the learner’s original audio after a turn. After the session closes,
      Gemini evaluates session conversation evidence. The final report combines acoustic and
      language evidence across pronunciation, fluency, grammar, and vocabulary.
  - title: Controlled access and publication
    description: >-
      Project documentation describes role, ownership, and entitlement checks for protected
      actions. Topic workflows use stable identities, working drafts, revision checks, and
      transactional publication. Controlled minor corrections retain their identity.
stack:
  - Java
  - Spring Boot
  - Spring Security
  - MongoDB
  - React
  - TypeScript
  - Vite
  - WebSocket
  - Gemini
  - AssemblyAI
  - Cartesia
  - Azure Speech
  - Docker Compose
sections:
  - id: speaking-ai
    title: Speaking AI, from learning goal to working feature
    paragraphs:
      - >-
        Learners practice conversations in real-world scenarios with suggested replies and sentence
        corrections. I owned this feature end to end, translating the learning requirements into a
        technical concept and implementation, then supporting integration with the wider team
        project.
      - >-
        AssemblyAI transcribes learner audio. The context builder combines the selected topic,
        memory, and recent exchanges for Gemini, and Cartesia synthesizes the generated reply.
        A separate acoustic assessment starts after the learner ends a turn. Both paths
        write session evidence to MongoDB, which also stores the final post-session feedback.
      - >-
        The speaking session uses ticket-based WebSocket communication. The runtime documentation
        describes bounded work, session recovery, and keeping committed text available if speech
        synthesis fails.
    images:
      - speaking-workspace
    diagram: speaking
  - id: speech-assessment
    title: Speech assessment and session feedback
    paragraphs:
      - >-
        After each turn, Azure Speech assesses the original audio for acoustic evidence such as
        pronunciation and fluency. This runs separately from the conversation response.
      - >-
        When a session closes, Gemini evaluates conversation evidence for session-level language
        feedback. The report brings pronunciation, fluency, grammar, and vocabulary together.
        The screen shows example values for a practice session.
    images:
      - speaking-assessment
  - id: access-control
    title: Authentication and authorization
    paragraphs:
      - >-
        My contributions included application authentication and authorization. Project
        documentation describes JWT sessions in HttpOnly cookies and Spring Security endpoint
        and method checks. Protected operations also check resource ownership and business
        eligibility, including entitlements.
      - >-
        Authentication establishes a user identity. Authorization and domain rules determine
        whether that user can perform an action on a specific resource.
  - id: topic-management
    title: Versioned topic management
    paragraphs:
      - >-
        I also contributed to the learning-content lifecycle. Stable topic and item identities
        connect version manifests to their published content.
      - >-
        Major changes use working drafts and revision checks before transactional publication.
        Controlled minor corrections update the current content while retaining its identity.
        The discovery screenshot shows how learners find the published content by CEFR level.
    images:
      - topic-discovery
sources:
  - label: Backend repository
    href: https://github.com/engolearn-platform/engolearn-backend
  - label: Frontend repository
    href: https://github.com/engolearn-platform/engolearn-frontend
  - label: Speaking AI runtime flows
    href: https://github.com/engolearn-platform/engolearn-backend/blob/main/docs/technical/speaking-ai/runtime-flows.md
  - label: Application authorization
    href: https://github.com/engolearn-platform/engolearn-backend/blob/main/docs/architecture/security-authorization.md
  - label: Topic authoring lifecycle
    href: https://github.com/engolearn-platform/engolearn-backend/blob/main/docs/technical/topic/management-authoring-api.md
perspective: >-
  EngoLearn gave me experience turning business and learning requirements into a coordinated
  feature, then balancing responsiveness, recoverability, access control, and content consistency
  across a larger system.
---
