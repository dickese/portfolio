---
title: EngoLearn
subtitle: AI-powered language learning platform
summary: Contributed to real-time AI speaking and speech assessment, application security, and versioned topic management.
organization: https://github.com/engolearn-platform
featured: true
tags:
  - Real-time speaking
  - STT → LLM → TTS
  - Azure Speech assessment
  - Authentication and authorization
  - Versioned topics
context: EngoLearn gives language learners a place to practice speaking with AI and receive speech assessment.
contributions:
  - title: Real-time speaking with AI
    description: Worked on the pipeline that converts speech to text, generates an AI reply, and turns that reply back into speech.
  - title: Speech assessment
    description: Worked on speech assessment using Azure Speech Service.
  - title: Authentication and authorization
    description: Contributed to the application controls that establish user identity and govern access.
  - title: Versioned topic management
    description: Worked on topic management with versioning for topic data.
flows:
  - label: Speaking practice
    steps:
      - Speech input
      - Speech-to-text
      - LLM response
      - Text-to-speech
      - Spoken reply
  - label: Speech assessment
    steps:
      - Learner speech
      - Azure Speech Service
      - Speech assessment
highlights:
  - title: Conversation and assessment
    description: The AI speaking workflow uses STT → LLM → TTS. Speech assessment uses Azure Speech Service.
  - title: Topic data lifecycle
    description: Versioning keeps track of changes to topic data over time.
  - title: Access control
    description: Authentication identifies the user and authorization governs what they can access.
---
