# Oog way's business (working title)
An education-first, AI-assisted MBA learning prototype for PromptEd 2026. Learn concepts, retrieve knowledge, practice mistakes, and apply concepts to business decisions.

## Run
Open index.html in a modern browser or serve the root folder with `python -m http.server 8000` and visit localhost:8000. No install, account, API key or network required. Static hosting is supported; no hosted URL has been configured yet.

## Current prototype
- Ten subject paths, 16 micro-lessons and 48 authored multiple-choice questions with explanations.
- Ten-item foundation diagnostic, unlimited practice, deterministic spaced review and local progress.
- Interactive fictional campus cafe price/advertising simulation with transparent arithmetic.
- Classroom activity guide and anonymous local progress export.
- Responsive interface; no punitive gamification.
- Generated with ChatGPT (GPT-6.2); draft material requires instructor review. No live LLM calls yet.

- the unnamed dung beetle: original animated SVG dung beetle, contextual hints and motivational coaching (rule-based, not live AI).
- Concept flashcards and six numerical drills with worked feedback.

## Next development
1. Validate curriculum, question difficulty, accessibility and simulation against faculty feedback.
2. Add server-side AI tutor (Socratic hints, grounded in reviewed curriculum), case generation with constraints and rubric-based formative feedback. Never place an API key in browser code.
3. Add richer item types, more modules, longitudinal mastery metrics, optional accounts and classroom assignments with consent and access controls.
4. Pilot with learners, collect actual anonymized feedback, fix issues, and prepare the required concept note, teaching note, prompt log, demo video and source ZIP.

See docs/product-brief.md and docs/prompt-log.md. This is not a completed or validated competition submission.
### Christmas UI iteration
The default learning screen is a winding checkpoint trail. GSAP is optionally loaded from a pinned CDN URL for entrance animation; CSS animations and all learning functions work without it. The mascot is an unnamed animated SVG. No logo yet.

## Iteration 4 — Master Oogway and connector fix
Participant requested replacing the dung beetle with Master Oogway in a flat 2D style (supplied reference), using wise/funny study dialogue and short authentic film quotations, and fixing dotted connector overlap with unit banners. Model: ChatGPT GPT-6.2. Implemented hand-authored SVG, distinct attributed movie quote action and original educational dialogue, and measured within-unit connector geometry with clipping and banner stacking. No official artwork or affiliation claimed; third-party character rights should be reviewed before submission. Oog way's business name retained. JavaScript syntax checked, browser QA pending.

## Optional narration and accounts
Read-aloud uses browser speech synthesis. Email magic-link login and cloud sync are configured against the dedicated Supabase project; email delivery and redirect testing remain pending. See [setup guide](docs/auth-and-audio-setup.md).

## Welcome experience
A cinematic, responsive welcome cover offers email sign-in or temporary guest study. Guest progress is held in page memory only and disappears on reload/exit; signed-in progress remains in the dedicated Supabase project. The original cover uses GSAP timeline sequencing, a CSS fallback, and reduced-motion handling. Main screen uses viewport-triggered reveals and subtle desktop pointer motion. No mandatory animation delay.

## Multi-round Decision Lab
Three fictional cases, market shocks, profit/cash outcomes, reflection and explicit report export. Only completion counts sync. Run engine tests with `node tests/decision-engine.test.cjs`. Curriculum developer handoff: `docs/lesson-integration.md`.
