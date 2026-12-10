# EngoLearn — AI-powered English Learning Platform

**September – December 2026 | Team of 5 | Collaborative academic project**

Suggested public role: Software Developer & Technical Coordinator (descriptive, not official team leader title).

Organization: https://github.com/engolearn-platform
Backend: https://github.com/engolearn-platform/engolearn-backend
Frontend: https://github.com/engolearn-platform/engolearn-frontend
Live demo (listed in project README; check availability before linking): https://engolearn.vercel.app/

## Overview
EngoLearn is an AI-powered English learning platform combining CEFR-aligned learning content, personalized learning experiences, proficiency assessment, and real-time speaking practice. Its backend follows a feature-oriented modular monolith using Spring Boot and MongoDB, supported by a React and TypeScript frontend.

## My role
I contributed as a software developer while supporting technical coordination in a five-person team. I helped the team leader monitor progress, refine business requirements, explore ideas and technical solutions, and assist other members with implementation challenges.

My primary ownership was the Speaking AI feature: I independently developed it from defining business requirements and conceptualizing the solution to technical implementation. I also contributed to speech assessment, authentication and authorization, and versioned topic management. Do not imply sole ownership of the platform or of every supporting subsystem.

## Flagship feature — Real-time Speaking with AI
The feature enables scenario-based English conversation with an AI partner, providing suggested replies, corrective feedback, and session-level assessment. It connects language-learning requirements to real-time speech and AI orchestration.

- Audio is exchanged through ticket-based WebSocket sessions.
- AssemblyAI performs speech recognition; Gemini builds conversational responses using topic context, memory and recent exchanges; Cartesia synthesizes speech.
- Committed text remains available if synthesis fails. Runtime documentation describes bounded workers, session recovery and durable turn/usage settlement.
- Independently after a learner turn ends, Azure Speech assesses original audio evidence for pronunciation and fluency.
- MongoDB persists session, transcripts, replies and acoustic records. After session closure, Gemini supports language assessment from conversation evidence; final feedback is persisted.

Use the supplied speaking-ai-architecture.webp reference from ASSET_MANIFEST.md. It depicts the parallel conversation and assessment paths and post-session processing. The backend currently documents four scored fields (pronunciation, fluency, grammar, vocabulary). The original diagram also lists Interaction; do not present it as an additional independent score without verification. A re-rendered accessible dark-theme diagram may preserve the flow and clarify score vs feedback. Treat diagram as simplified, not exact deployment topology.

## Additional contributions
### Speech assessment
Contributed to separation of acoustic and conversational processing, using Azure Speech and evidence-based session language assessment.

### Authentication & authorization
Contributed to application security, including authentication, role-based authorization and protected business operations. Project-level architecture uses JWT sessions in HttpOnly cookies, Spring Security endpoint and method authorization, ownership and entitlement checks. Avoid claims of absolute security.

### Versioned topic management
Contributed to a versioned learning content system. Project design uses stable topic/item identities, ordered version manifests, controlled MINOR corrections retaining identity, MAJOR working drafts, revision checks for conflicting changes and atomic publication retaining historical releases. Do not imply all released content is immutable: MINOR corrections are controlled in-place updates.

## Engineering challenges and decisions (documented project patterns)
| Concern | Approach |
| --- | --- |
| Conversation responsiveness | Separate acoustic assessment from conversation processing |
| Context | Topic context, memory, recent history and original transcript |
| Provider failure | Store intermediate evidence and committed text; fallback and recovery |
| Resource control | Bounded worker pool and semaphore |
| Consistency | Lifecycle, stable turn identity, recovery and versioned publication |
| Access | Role, ownership and business eligibility checks |

These are implementation/design observations supported by the public backend sources. Attribute only the reported feature ownership personally; no benchmark or measured impact has been supplied.

## Product gallery
Use actual EngoLearn screenshots supplied by the user (see ASSET_MANIFEST.md for paths and status):
- Landing page: public product positioning and CEFR learning experience; preferred overview/cover.
- Speaking workspace: café scenario, AI hints and sentence corrections.
- Assessment results: pronunciation, fluency, grammar and vocabulary with practice feedback.
- Topic discovery: CEFR filtering and real-world topics.

Visible assessment scores are sample session UI values, not project performance metrics. Keep actual Vietnamese UI intact; English captions explain each image. Do not use full-page generated design mockups as product screenshots. If images are not present in the workspace, retain explicitly labeled conceptual visuals until the originals are copied.

## Engineering perspective
The project reflects my interest in translating business requirements into practical technical solutions while balancing responsiveness, reliability, security and data consistency. It is a practical step toward my career direction in solution architecture and intelligent software systems.

## Stack (team project)
Java, Spring Boot, Spring Security, MongoDB, React, TypeScript, Vite, WebSocket, Gemini, AssemblyAI, Cartesia, Azure Speech, Docker Compose. Broader stack evidence in CONTENT_SOURCES. Keep this case study richer than VitaLoom; use expandable or readable sections without unnecessary interaction.
