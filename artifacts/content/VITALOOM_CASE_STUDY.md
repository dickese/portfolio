# VitaLoom — Personalized Health & Wellness Tracking Application

**September – November 2026 | Team of 2 | Collaborative academic project**
Role: Software Developer
Organization: https://github.com/vitaloom
Backend: https://github.com/vitaloom/vitaloom-backend
Mobile: https://github.com/vitaloom/vitaloom-frontend

## Overview
VitaLoom is a personalized health and wellness tracking application combining health data management, statistical insights, and intelligent AI assistance to support healthier daily habits.

## My role
As a member of a two-person team, I independently owned the development lifecycle of my assigned features, from business requirement analysis and solution design to technical implementation.

## Contributions
- Sleep & Water Tracking: developed tracking functionalities with a focus on optimizing health log retrieval, processing and aggregation workflows.
- AI Assistant: developed FAQ assistance using Retrieval-Augmented Generation (RAG) and native tool calling for personalized assistance based on user data.
- Data privacy: incorporated privacy-aware policies emphasizing consent, authorization and controlled access to personal health information.

## Engineering highlights (keep concise)
Project architecture separates metric-owned raw records from aggregate read models (ADR-001); calculate-on-read is the MVP direction. Assistant architecture uses Spring AI native tool calling and Gemini with approved FAQ retrieval, evidence validation, and deterministic backend authorization/domain controls (ADR-002). Sleep AI documents Redis caching and per-instance single-flight processing. These are project-level observations; do not claim a performance improvement number, full distributed coordination, compliance certification or verified production health-data processing.

Suggested simple conceptual flow: User request → consent and authorization → Spring AI/Gemini → approved FAQ retrieval or authorized personal tools → evidence/policy checks → response. The assistant does not independently grant data access.

## Stack (team project)
Java, Spring Boot, React Native, Expo, MongoDB, Redis, Spring AI, Gemini, Docker.

## Engineering perspective
The project reflects my interest in data-centric intelligent applications balancing personalization, processing efficiency and responsible AI integration.

Keep this case study compact; no need to repeat EngoLearn's deep technical narrative. Four user-provided UI illustrations and a 3:20 product walkthrough are available for manual import. Use the gallery and demo storyboard in [VITALOOM_MEDIA_SPEC.md](VITALOOM_MEDIA_SPEC.md), label illustrations as UI concepts, and distinguish team product context from personal ownership. Keep media optional until imported. Do not invent a live demo URL or show real health records.
