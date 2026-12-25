# Prompt log — development record (draft)
Date: 2026-12-25
Model: ChatGPT GPT-6.2
User's key prompt (verbatim):
> im participating in a competition where im supposed to build an education artefact related to business and management studies.
> i aim for something similar to Duolingo but for MBA subjects. it should have all the features of duolingo but less gamified and more leaned towards education.

The user supplied screenshots of PromptEd 2026 requirements and a repository link.
Output: initial product direction, static prototype, draft curriculum, assessment questions and deterministic scenario.
Design refinements within this initial response: replace punitive hearts/XP with unlimited attempts and provisional mastery; use transparent case arithmetic instead of invented AI forecasts; distinguish first-attempt accuracy and review performance; explicitly disclose absence of live AI and faculty validation.
No external user testing or feedback yet. Future iterations must record actual prompts, models, observed output, changes and rationale. This Markdown file is a working log; final competition requirement is Word format.
## Iteration 2 — 2026-12-25
Model: ChatGPT GPT-6.2.
User prompt: “continue, similarly like duo duck, i want a mascot that makes the whole this interactive and fun. so we choose ? dung beetle viola broski. motivation ? \"ik its shit but i can move a hill with my toes\".” User requested renaming to Business Beetle and deferring the BB logo. A rough beetle-and-ball sketch was supplied.
Refinement: implemented an original SVG mascot from the sketch concept, reduced-motion support, contextual hints, motivation and next-step navigation. Used a classroom-friendly public-facing motto while retaining the original creative inspiration here. Expanded the course set, added recall flashcards and numerical drills. Coaching remains rule-based; no live model calls. No actual learner feedback yet.

## Iteration 3 — 2026-12-25
User clarified “viola broski” was an expression, not the mascot name. Requested Christmas red, winding round checkpoints like the supplied Duolingo screenshot, a muscular black beetle with a cute funny face, and GSAP-inspired hover animation. Implemented red theme, round open-access lesson and review checkpoints, guidebooks, redesigned vector character, spring hover/press states and optional GSAP entry animations with reduced-motion handling. The original informal motto remains in the character guide. No BB logo yet. Syntax checked; live browser testing pending.

## Iteration 4 — Master Oogway and connector fix
Participant requested replacing the dung beetle with Master Oogway in a flat 2D style (supplied reference), using wise/funny study dialogue and short authentic film quotations, and fixing dotted connector overlap with unit banners. Model: ChatGPT GPT-6.2. Implemented hand-authored SVG, distinct attributed movie quote action and original educational dialogue, and measured within-unit connector geometry with clipping and banner stacking. No official artwork or affiliation claimed; third-party character rights should be reviewed before submission. Business Beetle name retained. JavaScript syntax checked, browser QA pending.

## Iteration 5 — Product rename
User requested changing Business Beetle to “Oog way's business”. Updated visible branding, browser title, progress export filename and current documentation while preserving existing local progress and historical prompt records. Model: ChatGPT GPT-6.2.

## Iteration 6 — narration and account sync
User asked for voice dictating study blocks/questions and Supabase email login to track progress. Model: ChatGPT GPT-6.2. Added browser read-aloud controls and selectable generic mentor-style narration, not a movie voice clone. Prepared passwordless Supabase email sign-in, separate guest data, revision-based cloud progress sync and user-owned RLS schema. Dedicated project not yet selected; no live DB or email tests. No API secrets committed.

## Iteration 7 — connector captions and Supabase connection
User supplied a screenshot of dots crossing lesson captions and authorized dedicated project qlysuywoyvfbkqvqykke. Model: ChatGPT GPT-6.2. Increased checkpoint spacing, added opaque caption backing, and draw each segment only between the prior caption bottom and next checkpoint top. Applied progress schema to the dedicated database, confirmed RLS and grants and no security advisor lints, and committed public client configuration only. Auth dashboard redirects and actual email delivery remain untested.

## Iteration 8 — Animated welcome and guest policy
User requested a slow, cool animated cover with sign in/continue as guest (progress not saved) and responsive main-page animations inspired by GSAP. Implemented a cinematic red/gold scene with Oogway, floating petals, staggered timeline reveals, animated entry and viewport-triggered unit reveals. Guest progress now stays in memory only; older local progress is not automatically imported. Existing authenticated progress sync remains. Referenced GSAP timeline documentation https://gsap.com/docs/v3/GSAP/gsap.timeline()/ and responsive animation patterns. Original implementation, no copied template. Syntax checked; browser and email flow remain to be tested.

## Iteration 9 — Wise elder narration
User reported that the current voice felt artificial and requested an older, low-pitched, softer, wise mentor voice. Model: ChatGPT GPT-6.2. Ranked higher-quality English voices and suitable male voices, tuned rate/pitch by available voice quality, added a preview, and reset the narrator preference to the new default. Browser audio remains device-dependent; no exact character voice clone. Syntax checked; playback not independently verified.

## Iteration 10 — Parallel development
User delegated lessons to another developer. Model: ChatGPT GPT-6.2. Added three deterministic multi-round business simulations with disclosed assumptions, prediction, alternative comparisons, reflection and export; added classroom workshop and curriculum handoff. Existing curriculum unchanged. Engine arithmetic smoke tests and syntax checks passed. Browser testing pending; no live LLM.

## Iteration 11 — Study tools
User requested continuing platform work while another developer prepares lessons. Model: ChatGPT GPT-6.2. Added a curriculum retrieval coach, adaptive daily push and mistake journal. Cleared temporary case and chat data on account changes. Existing lessons unchanged. Live AI remains pending credentials, deployment access and budget controls. Syntax checked; full browser QA pending.
