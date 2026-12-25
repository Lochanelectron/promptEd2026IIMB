# Oog way's business
*The way to business wisdom.*

I am building an education-first MBA learning platform for PromptEd 2026. My idea is to bring Duolingo's approachable learning experience to business and management studies, while putting understanding, revision and managerial decision-making ahead of points and rewards.

I use ChatGPT (GPT-6.2) as an AI-assisted development partner. Another developer is preparing expanded lesson content, which I plan to integrate separately. I have integrated the first expanded curriculum contribution while preserving all existing lesson and question IDs.

## Try the prototype
- [Website](https://prompted2026iimb.vercel.app) — my expected Vercel production URL; the latest deployment has not been independently verified.
- Locally, serve the repository with `python -m http.server 8000` and open `http://localhost:8000`. Core learning features require no account or paid model key; CDN-based animation, cloud authentication and some speech voices require internet access.

## What I have built
- Ten subject paths, 40 introductory lessons, 120 multiple-choice questions, a foundation diagnostic and six numerical exercises.
- A winding checkpoint trail, guidebooks, flashcards, spaced review, a mistake journal, adaptive daily practice and a searchable question bank with comprehensive practice tests.
- A cinematic red-and-gold welcome screen, GSAP motion, accessible reduced-motion settings and responsive layouts.
- Master Oogway as a wise, humorous study companion, with original educational dialogue and short attributed film excerpts.
- Browser read-aloud controls and a selectable, slower mentor-style voice.
- Email magic-link authentication and Supabase progress synchronization infrastructure. Guest progress is temporary and disappears on refresh or exit.
- Three fictional multi-round business simulations, a quick café calculator, case-report export and a facilitated classroom activity.
- A conversational offline study coach that retrieves relevant existing lesson explanations.

## Educational approach
I want students to learn, recall, apply, explain and revisit. I use provisional mastery rather than punitive gamification, and transparent mathematical simulations rather than unsupported AI forecasts. Students can explore lessons freely and retry mistakes without penalties.

## Implementation
I started with a lightweight HTML/CSS/JavaScript prototype, then separated the decision engine, study tools, account flow and welcome styles into modules. Supabase provides the account and progress infrastructure; Vercel hosts the application. I keep provider secrets out of frontend code.

## Development and verification
I have used AI-assisted code development and draft educational material. JavaScript syntax checks and decision-engine arithmetic smoke tests have passed. To run the included engine tests locally: `node tests/decision-engine.test.cjs`.

I still need to verify browser rendering, email delivery, cross-user access, cloud synchronization and the final Vercel deployment. The current tutor is retrieval-based, not live generative AI. Narration quality varies by device. I have not completed a learner pilot or obtained faculty validation. Master Oogway is a third-party character; I need to review permissions or replace the mascot before public competition submission if required.

## My next steps
1. Integrate the expanded curriculum and validate its content.
2. Add secure, budget-controlled live AI tutoring if access is approved.
3. Test the app with students and faculty, record genuine feedback and improve it.
4. Prepare the concept note, teaching note, prompt log, demo video and source ZIP.

## Documentation
- [Product brief](docs/product-brief.md)
- [Development prompt log](docs/prompt-log.md)
- [Mascot guide](docs/mascot-guide.md)
- [Authentication and audio setup](docs/auth-and-audio-setup.md)
- [Lesson integration handoff](docs/lesson-integration.md)
- [Study tools](docs/study-tools.md)

This is a working prototype, not a completed or validated competition submission.
