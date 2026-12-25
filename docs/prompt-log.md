# Prompt log — development record (draft)
Date: 2026-12-25
Model: ChatGPT GPT-6.2
My original prompt (verbatim):
> im participating in a competition where im supposed to build an education artefact related to business and management studies.
> i aim for something similar to Duolingo but for MBA subjects. it should have all the features of duolingo but less gamified and more leaned towards education.

I supplied screenshots of PromptEd 2026 requirements and a repository link.
AI-assisted output: initial product direction, static prototype, draft curriculum, assessment questions and deterministic scenario.
My design refinements in this iteration: replace punitive hearts/XP with unlimited attempts and provisional mastery; use transparent case arithmetic instead of invented AI forecasts; distinguish first-attempt accuracy and review performance; explicitly disclose absence of live AI and faculty validation.
No external user testing or feedback yet. I will record actual prompts, models, observed output, changes and rationale in future iterations. This Markdown file is a working log; final competition requirement is Word format.
## Iteration 2 — 2026-12-25
Model: ChatGPT GPT-6.2.
My prompt: “continue, similarly like duo duck, i want a mascot that makes the whole this interactive and fun. so we choose ? dung beetle viola broski. motivation ? \"ik its shit but i can move a hill with my toes\".” I requested renaming to Business Beetle and deferring the BB logo. I supplied a rough beetle-and-ball sketch.
With ChatGPT's assistance, I implemented an original SVG mascot from the sketch concept, reduced-motion support, contextual hints, motivation and next-step navigation. I used a classroom-friendly public-facing motto while retaining the original creative inspiration here. I expanded the course set, added recall flashcards and numerical drills. Coaching remains rule-based; no live model calls. No actual learner feedback yet.

## Iteration 3 — 2026-12-25
I clarified “viola broski” was an expression, not the mascot name. I requested Christmas red, winding round checkpoints like the supplied Duolingo screenshot, a muscular black beetle with a cute funny face, and GSAP-inspired hover animation. With ChatGPT's assistance, I implemented the red theme, round open-access lesson and review checkpoints, guidebooks, redesigned vector character, spring hover/press states and optional GSAP entry animations with reduced-motion handling. I retained the original informal motto in the development history. No BB logo yet. Syntax checked; live browser testing pending.

## Iteration 4 — Master Oogway and connector fix
I requested replacing the dung beetle with Master Oogway in a flat 2D style (supplied reference), using wise/funny study dialogue and short authentic film quotations, and fixing dotted connector overlap with unit banners. Model: ChatGPT GPT-6.2. With ChatGPT's assistance, I added a hand-authored SVG, distinct attributed movie quote action and original educational dialogue, and measured within-unit connector geometry with clipping and banner stacking. No official artwork or affiliation claimed; third-party character rights should be reviewed before submission. Business Beetle name retained. JavaScript syntax checked, browser QA pending.

## Iteration 5 — Product rename
User requested changing Business Beetle to “Oog way's business”. I used ChatGPT to update visible branding, browser title, progress export filename and current documentation while preserving existing local progress and historical prompt records. Model: ChatGPT GPT-6.2.

## Iteration 6 — narration and account sync
I asked for voice dictating study blocks/questions and Supabase email login to track progress. Model: ChatGPT GPT-6.2. I used ChatGPT to add browser read-aloud controls and selectable generic mentor-style narration, not a movie voice clone. I prepared passwordless Supabase email sign-in, separate guest data, revision-based cloud progress sync and user-owned RLS schema. Dedicated project not yet selected; no live DB or email tests. No API secrets committed.

## Iteration 7 — connector captions and Supabase connection
I supplied a screenshot of dots crossing lesson captions and authorized dedicated project qlysuywoyvfbkqvqykke. Model: ChatGPT GPT-6.2. With ChatGPT's assistance, I increased checkpoint spacing, added opaque caption backing, and adjusted each segment only between the prior caption bottom and next checkpoint top. I applied the progress schema with AI assistance to the dedicated database, confirmed RLS and grants and no security advisor lints, and committed public client configuration only. Auth dashboard redirects and actual email delivery remain untested.

## Iteration 8 — Animated welcome and guest policy
User requested a slow, cool animated cover with sign in/continue as guest (progress not saved) and responsive main-page animations inspired by GSAP. With ChatGPT's assistance, I implemented a cinematic red/gold scene with Oogway, floating petals, staggered timeline reveals, animated entry and viewport-triggered unit reveals. Guest progress now stays in memory only; older local progress is not automatically imported. Existing authenticated progress sync remains. I referenced GSAP timeline documentation https://gsap.com/docs/v3/GSAP/gsap.timeline()/ and responsive animation patterns. Original implementation, no copied template. Syntax checked; browser and email flow remain to be tested.

## Iteration 9 — Wise elder narration
I noticed that the current voice felt artificial and requested an older, low-pitched, softer, wise mentor voice. Model: ChatGPT GPT-6.2. I used ChatGPT to rank higher-quality English voices and suitable male voices, tuned rate/pitch by available voice quality, added a preview, and reset the narrator preference to the new default. Browser audio remains device-dependent; no exact character voice clone. Syntax checked; playback not independently verified.

## Iteration 10 — Parallel development
I delegated lessons to another developer. Model: ChatGPT GPT-6.2. I used ChatGPT to add three deterministic multi-round business simulations with disclosed assumptions, prediction, alternative comparisons, reflection and export; added classroom workshop and curriculum handoff. Existing curriculum unchanged. Engine arithmetic smoke tests and syntax checks passed. Browser testing pending; no live LLM.

## Iteration 11 — Study tools
User requested continuing platform work while another developer prepares lessons. Model: ChatGPT GPT-6.2. I used ChatGPT to add a curriculum retrieval coach, adaptive daily push and mistake journal. I also cleared temporary case and chat data on account changes. Existing lessons unchanged. Live AI remains pending credentials, deployment access and budget controls. Syntax checked; full browser QA pending.

## Iteration 12 — Documentation organization
I asked ChatGPT (GPT-6.2) to organize my repository writings in first person rather than referring to me as the participant or user. I kept historical prompts verbatim where already recorded, clarified AI-assisted implementation, and updated the README and project brief to reflect the current prototype rather than outdated features. No application code was changed.

## Iteration 13 — Curriculum integration
I reviewed my co-developer's PR #1 (saivignesh22) with ChatGPT GPT-6.2. I accepted the 24 additional lessons and 72 MCQs, taking the prototype to 40 lessons and 120 questions across ten subjects. I retained every original lesson and its question ordering, as well as the current root platform modules. I excluded redundant copies of the app under docs/ to preserve a single source of truth. I checked curriculum structure, answer indices, stable IDs and JavaScript syntax; browser deployment and faculty validation remain pending. Vercel requested authorization for the fork commit; that requires the account owner's dashboard approval.

## Iteration 14 — Rough prototype preparation
I asked ChatGPT GPT-6.2 to continue ahead of my rough prototype submission. I added a dedicated question bank with subject, lesson, search and progress filters, individual question attempts, configurable practice lengths and a 40-question cross-unit practice test. I reused the existing assessment and progress engine and left all 120 questions unchanged. I prepared a concise demo checklist. Syntax and curriculum counts checked; full browser testing and end-to-end authentication remain pending.

## Navigation polish
I noticed the Tutor tab did not share the red hover highlight and active state of the other tabs. With ChatGPT's assistance, I moved Tutor into the common navigation routing and standardized the hover, focus and selected styles. Syntax checked; browser verification pending.
