Cross-Model Personal AI Layer
Cross-Model Personal AI Layer
High-Level Design (HLD)

Document version: 1.0
**Status: Proposed Architecture**
**Product category: Cross-model personal AI infrastructure**
**Architecture approach: Modular, model-independent, feedback-driven system**

<p class="research-edit-note">Not the same as <a href="notera-personal-intelligence.html">Personal Intelligence for Learning</a> (Notera): that line is about educational materials, tutoring, and lesson intelligence. This document is the broader layer that could sit above many models and tools — including, in principle, Notera.</p>

## Executive Summary

We propose building a cross-model personal AI layer (historically drafted as a “Personal Intelligence Platform”) that continuously improves the relationship between an individual and AI.

**The platform has two interconnected objectives**

Personal Intelligence: Improve AI's ability to understand, assist and adapt to an individual over time.
Human Intelligence: Help individuals improve their knowledge, reasoning, critical thinking, learning and independent problem-solving abilities.

The platform sits between users and foundation models such as OpenAI, Anthropic, Google and open-source models.

It learns from user-approved interactions, builds an evolving personal knowledge and preference model, adapts AI responses, and evaluates whether interactions contribute to meaningful human learning.

The platform does not require training a new foundation model. Its intelligence comes from persistent memory, personalisation, feedback learning, orchestration and evaluation.

### Core Design Principle

AI should not simply become better at completing tasks for a person.

It should become better at helping that person accomplish tasks while developing their ability to accomplish similar tasks independently.

## Problem Statement

Current AI assistants are primarily optimised to generate useful responses and complete tasks.

**However, they have several limitations**

Personal context is fragmented across conversations and providers.
Users repeatedly explain their background, preferences and goals.
AI responses can remain generic despite repeated interactions.
Users can become dependent on generated answers rather than developing their own understanding.
Most systems do not systematically measure whether users retain knowledge or improve independent problem-solving ability.

The proposed platform addresses these problems through a continuously evolving personal intelligence system.

## Product Objectives

### Primary Objectives

### Objective A: Improve AI personalization

Learn individual preferences and communication patterns.
Maintain long-term personal knowledge.
Understand user intent and context.
Adapt prompts and responses.
Work across different foundation models.
Learn from feedback and corrections.
### Objective B: Improve human capabilities

Encourage active learning.
Develop independent reasoning.
Identify knowledge gaps.
Improve long-term knowledge retention.
Encourage critical thinking.
Gradually increase problem-solving ability.
Reduce unnecessary dependency on AI.
### Non-Goals

**The initial platform will not**

Train a new general-purpose foundation model.
Replace existing AI providers.
Function as a conventional education management system.
Automatically assume every interaction should become a learning session.
Store every conversation permanently.
Measure intelligence using a single universal score.

## High-Level Architecture

The system is organized into six major layers.

Experience Layer
Intelligence Orchestration Layer
Personal Intelligence Layer
Human Development Layer
Model Integration Layer
Data and Evaluation Layer
### Architecture Diagram

```mermaid
flowchart TB

U[User]

subgraph Experience["Experience Layer"]

WEB[Web Application]

EXT[Browser Extension - Future]

API[Developer API - Future]

end

subgraph Orchestration["Intelligence Orchestration"]

GW[API Gateway]

INTENT[Intent and Task Classifier]

ROUTER[Interaction Router]

CONTEXT[Context Builder]

EVAL[Response Evaluator]

end

subgraph Personal["Personal Intelligence Layer"]

MEM[Personal Memory Engine]

PREF[Preference Learning]

PROFILE[Personal Profile]

KNOW[Personal Knowledge Graph]

ADAPT[Prompt Adaptation Engine]

end

subgraph Human["Human Development Layer"]

MODE[Learning Mode Controller]

GAP[Knowledge Gap Detector]

COACH[Reasoning and Learning Coach]

RET[Retrieval Practice]

PROGRESS[Capability Progress Tracker]

end

subgraph Models["Model Integration Layer"]

PROVIDER[Provider Abstraction]

OPENAI[OpenAI]

ANTHROPIC[Anthropic]

GOOGLE[Google]

LOCAL[Local Models]

end

subgraph Data["Data and Evaluation Layer"]

DB[(PostgreSQL)]

VECTOR[(Vector Search)]

EVENTS[(Interaction Events)]

BENCH[Evaluation and Benchmarking]

end

U --> WEB

U --> EXT

U --> API

WEB --> GW

EXT --> GW

API --> GW

GW --> INTENT

INTENT --> ROUTER

ROUTER --> CONTEXT

CONTEXT <--> MEM

CONTEXT <--> PREF

CONTEXT <--> PROFILE

CONTEXT <--> KNOW

ROUTER --> MODE

MODE --> GAP

MODE --> COACH

MODE --> RET

GAP --> PROGRESS

COACH --> PROGRESS

RET --> PROGRESS

CONTEXT --> ADAPT

ADAPT --> PROVIDER

PROVIDER --> OPENAI

PROVIDER --> ANTHROPIC

PROVIDER --> GOOGLE

PROVIDER --> LOCAL

OPENAI --> EVAL

ANTHROPIC --> EVAL

GOOGLE --> EVAL

LOCAL --> EVAL

EVAL --> GW

GW --> WEB

MEM --> DB

MEM --> VECTOR

PROFILE --> DB

PREF --> DB

KNOW --> DB

PROGRESS --> DB

ROUTER --> EVENTS

EVAL --> BENCH

EVENTS --> BENCH

PROGRESS --> BENCH

```

## Core Components

### Experience Layer

Provides the interface through which users interact with the platform.

Initial components
Web application.
Conversation interface.
Personal intelligence dashboard.
Learning and reasoning interface.
Feedback controls.
Memory and privacy settings.
Future components
Browser extension.
IDE integrations.
Mobile applications.
Developer API.
Integrations with productivity applications.

The experience layer should allow users to interact with multiple models without changing their personal intelligence profile.

### Intelligence Orchestration Layer

Responsible for coordinating every interaction.

A. Intent and Task Classifier

Identifies what the user wants to accomplish.

**Example intent categories**

Information retrieval.
Content generation.
Technical problem-solving.
Research.
Decision-making.
Learning.
Creative exploration.
Task execution.

It also identifies whether the user wants an answer, guided assistance or both.

B. Interaction Router

Determines the appropriate processing workflow.

**For example**

Direct answer workflow.
Personalized answer workflow.
Guided learning workflow.
Critical thinking workflow.
Research and verification workflow.
C. Context Builder

Retrieves relevant information from the user's personal intelligence profile.

**It selects**

Relevant personal knowledge.
Previous decisions.
Active projects.
Communication preferences.
Learning history.
Known knowledge gaps.

Only relevant information should be included in the model context.

D. Prompt Adaptation Engine

Transforms the original user request into an enriched instruction.

It must preserve the user's original intent and avoid introducing unsupported assumptions.

The adaptation process should be transparent and inspectable.

E. Response Evaluator

Evaluates the response against the original request and relevant personal context.

**Possible evaluation dimensions**

Intent preservation.
Factual accuracy.
Context relevance.
Preference alignment.
Completeness.
Learning value when applicable.

Evaluation should not rely exclusively on another LLM. Deterministic checks, source verification and user feedback should also be incorporated.

## Personal Intelligence Layer

This layer maintains an evolving representation of the individual.

### Personal Profile Engine

Maintains relatively stable information about the individual.

**Examples**

Professional background.
Technical expertise.
Long-term goals.
Communication preferences.
Areas of interest.
Active projects.

Information should include its source, confidence and last verification time.

### Personal Memory Engine

Stores information learned from user-approved interactions.

**Memory categories**

### Category

Examples

Semantic

Knowledge, facts and preferences

Episodic

Important previous interactions

Procedural

How the user approaches tasks

Project

Ongoing work and decisions

Learning

Concepts understood and knowledge gaps

**Memory lifecycle**

Capture an interaction.
Extract potential memories.
Classify the information.
Check for duplicates or contradictions.
Assign confidence and provenance.
Apply memory update policies.
Make approved information available for future retrieval.

A single correction should not automatically become a permanent user preference.

### Preference Learning Engine

Learns how users prefer AI to behave.

**Examples**

Response length.
Technical depth.
Communication style.
Explanation structure.
Preferred problem-solving approach.
Level of detail.

The engine should distinguish explicit instructions from inferred preferences.

Preference changes should be reversible.

### Personal Knowledge Graph

**Represents relationships between**

People.
Projects.
Technologies.
Concepts.
Decisions.
Goals.
Learning topics.

**Example**

```mermaid
flowchart LR

USER[User]

PROJECT[Project]

TECH[Technology]

CONCEPT[Concept]

GAP[Knowledge Gap]

USER --> PROJECT

PROJECT --> TECH

TECH --> CONCEPT

USER --> GAP

GAP --> CONCEPT

```

### Personalization Feedback Loop

**After each interaction**

Capture explicit feedback.
Identify accepted or rejected suggestions.
Identify repeated corrections.
Update preference confidence.
Update relevant memories when appropriate.
Evaluate whether future responses improve.

The platform must avoid learning from ambiguous signals without sufficient evidence.

## Human Development Layer

This layer focuses on improving the individual's capabilities.

It must operate alongside personalization, not replace it.

### Learning Mode Controller

Determines how the AI should interact based on the user's goal.

**Initial interaction modes**

### Mode

Behavior

Execute

Complete the requested task

Explain

Explain concepts and reasoning

Guide

Help the user solve a problem

Challenge

Ask questions and challenge assumptions

Practice

Test understanding and recall

Reflect

Review decisions and reasoning

The user should always be able to select or override the mode.

### Knowledge Gap Detector

Identifies areas where the user may need additional understanding.

**It uses evidence such as**

Incorrect answers.
Repeated misunderstandings.
Failed problem-solving attempts.
Difficulty explaining a concept.
Inability to apply knowledge to new situations.

A lack of evidence must not be treated as a lack of ability.

### Reasoning and Learning Coach

Helps users develop stronger problem-solving habits.

**Techniques include**

Socratic questioning.
Step-by-step reasoning exercises.
Worked examples.
Self-explanation.
Counterexamples.
Alternative solution exploration.
Reflection on decisions.

The system should encourage users to reason independently without making ordinary assistance unnecessarily difficult.

### Retrieval Practice Engine

Revisits previously learned concepts.

**Capabilities**

Scheduled knowledge checks.
Short quizzes.
Concept explanations.
Practical exercises.
Application to unfamiliar problems.

It should distinguish short-term recall from actual understanding and transfer.

### Capability Progress Tracker

Tracks evidence of human development.

**Potential dimensions**

Knowledge retention.
Independent problem-solving.
Conceptual understanding.
Application to new problems.
Critical thinking.
Confidence calibration.

The platform should not claim to measure general intelligence or diagnose cognitive abilities.

## Model Integration Layer

The platform must remain independent of foundation model providers.

### Provider Abstraction

A common interface should support different model providers.

**Responsibilities**

Model selection.
Prompt submission.
Response normalization.
Streaming.
Token usage tracking.
Error handling.
Retry and fallback policies.

**Initial integrations**

OpenAI.
Anthropic.

**Future integrations**

Google Gemini.
Local and open-weight models.
### Model Routing

**The router selects an appropriate model based on**

Task complexity.
Required capabilities.
Latency.
Cost.
Context window.
User preference.
Provider availability.

The personalization engine should remain independent of the selected model.

### Cross-Model Consistency

The same personal context and relevant preferences should be available across supported providers.

We should measure whether personalization improvements transfer between models rather than assuming that they do.

## Data Architecture

### Proposed Technology Stack

### Layer

Proposed technology

Frontend

Next.js / React

Backend

Node.js / TypeScript

API

REST initially

Database

PostgreSQL

Vector retrieval

pgvector

Knowledge graph

PostgreSQL relational graph initially

Cache

Redis

Background jobs

Queue-based workers

Authentication

Secure session-based authentication

AI integration

Provider abstraction

Deployment

AWS / managed cloud infrastructure

Monitoring

OpenTelemetry-compatible observability

These are proposed choices, not mandatory technology decisions.

### Logical Data Model

User
id
email
created_at
settings
PersonalProfile
id
user_id
profile_data
version
updated_at
Memory
id
user_id
memory_type
content
confidence
source
status
last_verified_at
expires_at
Preference
id
user_id
preference_type
preference_value
confidence
evidence_count
updated_at
Interaction
id
user_id
original_prompt
selected_mode
provider
model
response
created_at
Feedback
id
user_id
interaction_id
feedback_type
feedback_value
created_at
LearningRecord
id
user_id
concept_id
assessment_type
score
evidence
created_at
KnowledgeNode
id
user_id
node_type
name
metadata
KnowledgeEdge
id
user_id
source_node_id
target_node_id
relationship_type

All personal data must be isolated by user identity.

## Main Interaction Workflows

### Personalized AI Workflow

```mermaid
sequenceDiagram

participant U as User

participant API as Backend

participant I as Intent Engine

participant M as Memory Engine

participant P as Preference Engine

participant A as Prompt Adapter

participant L as Model Provider

participant E as Evaluator

U->>API: Submit prompt

API->>I: Classify intent

I->>M: Retrieve relevant memories

I->>P: Retrieve preferences

M-->>A: Relevant personal context

P-->>A: User preferences

A->>L: Enhanced prompt

L-->>E: Generated response

E->>E: Evaluate response

E-->>API: Response and evaluation

API-->>U: Return response

U->>API: Optional feedback

API->>M: Update approved memories

API->>P: Update preference evidence

```

```mermaid
sequenceDiagram

participant U as User

participant R as Interaction Router

participant K as Knowledge Engine

participant C as Learning Coach

participant A as Assessment Engine

participant DB as Progress Store

U->>R: Submit learning request

R->>K: Retrieve learning history

K-->>R: Current knowledge context

R->>C: Start guided interaction

C-->>U: Explanation or challenge

U->>C: Attempt or answer

C->>A: Evaluate understanding

A->>A: Identify knowledge gaps

A->>DB: Save learning evidence

DB-->>R: Updated learning state

R-->>U: Feedback and next exercise

```

## Security, Privacy and Responsible AI

Personal intelligence data is highly sensitive in practice, even when individual fields appear harmless.

Privacy must be a foundational architectural requirement.

### Data Protection

Encryption in transit and at rest.
Strict user-level data isolation.
Secure authentication and authorization.
Secrets management.
Audit logging.
Retention policies.
Data export and deletion.
Access controls for background workers.
### User Control

**Users must be able to**

View stored memories.
Correct inaccurate information.
Approve or reject inferred preferences.
Disable memory collection.
Delete individual memories.
Delete their account data.
Select which interactions can contribute to learning.
### Responsible Personalization

**The system must**

Distinguish facts from inferences.
Preserve uncertainty.
Avoid reinforcing incorrect beliefs.
Detect contradictory information.
Avoid treating temporary behavior as permanent preference.
Avoid creating dependency through unnecessary engagement.
Support independent thinking rather than manipulating users.
### Human Development Safety

The system should not confuse agreement with learning.

It must encourage users to question incorrect explanations and independently verify important claims.

Progress should be measured using demonstrated capabilities, not time spent with the AI.

## Evaluation and Measurement Framework

Evaluation is one of the most important parts of this platform.

We need to prove that both sides of the system improve.

### AI Personalization Metrics

### Metric

Purpose

Acceptance rate

Whether users accept responses

Editing effort

How much users need to change

Intent preservation

Whether original intent is maintained

Preference alignment

Whether responses follow learned preferences

Memory precision

Whether retrieved memories are relevant and correct

Cross-model transfer

Whether personalization works across models

### Human Development Metrics

### Metric

Purpose

Independent task performance

Can the user solve without AI?

Knowledge retention

Can the user recall concepts later?

Transfer learning

Can the user apply knowledge to new problems?

Reasoning quality

Can the user identify assumptions and justify conclusions?

Error detection

Can the user identify incorrect AI outputs?

Confidence calibration

Does confidence correspond to actual performance?

### Experimental Design

**We should compare three conditions**

A. Standard AI

User interacts with a foundation model using the original prompt.

B. Personalized AI

The model receives static personal memory and preferences.

C. Continuously Learning AI

The model receives dynamically updated context, preference learning and feedback-driven adaptation.

**For human development, separately compare**

Direct answer-based AI.
Guided learning AI.
Adaptive learning AI.

Use repeated tasks, delayed assessments and unfamiliar transfer tasks.

The experiment should control for model quality, task difficulty, practice time and user experience.

The objective is to determine whether continuous personalization improves AI outcomes and whether guided interaction improves independent human performance.

## Deployment Architecture

### Initial Deployment

Start with a modular monolith rather than a large microservices architecture.

**Suggested backend modules**

Authentication Module.
User Profile Module.
Conversation Module.
Intent Classification Module.
Memory Module.
Preference Learning Module.
Prompt Adaptation Module.
Model Provider Module.
Learning Coach Module.
Assessment Module.
Evaluation Module.

**Background workers handle**

Memory extraction.
Embedding generation.
Preference updates.
Knowledge graph updates.
Scheduled assessments.
Evaluation jobs.
### Infrastructure

**Initial deployment can use**

Managed PostgreSQL with pgvector.
Redis for caching and job coordination.
Object storage for optional user-uploaded content.
Stateless Node.js API instances.
Separate worker processes.
Centralized logs, metrics and traces.

This provides a manageable starting point while preserving clear module boundaries.

## MVP Scope

The first version should prove the central hypothesis rather than implement the entire architecture.

### Phase 1: Personal Intelligence Foundation

User authentication.
Personal profile.
Conversation interface.
OpenAI and Anthropic integrations.
Structured personal memory.
Semantic memory retrieval.
Basic feedback collection.
### Phase 2: Adaptive Personalization

Preference extraction.
Preference confidence scoring.
Prompt adaptation.
Memory updates.
Response evaluation.
Cross-model personalization tests.
### Phase 3: Human Intelligence

Execute, Explain and Guide modes.
Knowledge gap tracking.
Self-explanation exercises.
Retrieval practice.
Independent problem assessments.
Learning progress history.
### Phase 4: Co-evolution

Connect personalization and learning feedback.
Adapt explanations to demonstrated understanding.
Increase challenge as capability improves.
Measure long-term AI and human improvement.
Run controlled experiments.

## Key Technical Risks

### Risk

Mitigation

Incorrect personal memories

Provenance, confidence and user correction

Memory overload

Relevance-based retrieval and expiration

Incorrect preference learning

Evidence thresholds and reversible updates

Model-specific behavior

Provider abstraction and cross-model testing

Hallucinated personalization

Source-grounded context and evaluation

User dependency

Guided learning and independent assessments

Misleading progress metrics

Delayed tests and unfamiliar tasks

High inference costs

Caching, smaller models and selective evaluation

Privacy violations

Isolation, encryption and consent controls

## Success Criteria

The architecture will be considered successful only when experiments demonstrate both outcomes.

Personal Intelligence Success

The continuously learning system should outperform standard prompting and static personalization on predefined user tasks.

Human Intelligence Success

Users should demonstrate measurable improvements in knowledge retention, reasoning and independent task performance compared with appropriate control conditions.

Combined Success

The system should demonstrate that improved understanding of the individual enables better assistance, while better assistance supports the individual's long-term capability development.

These are research objectives, not assumed outcomes.

## Long-Term Architecture Evolution

**The platform can evolve through four stages**

### Stage 1 — Personal AI Assistant

Understands user context and provides personalized responses.

### Stage 2 — Personal Intelligence System

Learns preferences, behavior, knowledge and long-term context.

### Stage 3 — Human Development System

Develops independent reasoning, knowledge and problem-solving abilities.

### Stage 4 — Human-AI Co-evolution Platform

Continuously adapts both AI assistance and learning experiences based on demonstrated progress.

## Final Architectural Thesis

We are not building another foundation model, chatbot or memory database.

We are building an adaptive intelligence infrastructure that connects a person's knowledge, preferences, goals and learning progress to existing AI systems.

**Its purpose is twofold**

Make AI progressively better at understanding and helping each individual.
Make each individual progressively more capable of thinking, learning and solving problems independently.

The ultimate vision is an AI system where human intelligence and artificial intelligence compound together over time.
