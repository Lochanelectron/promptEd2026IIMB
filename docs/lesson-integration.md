# My lesson developer handoff

I am keeping platform development separate from the expanded curriculum. I have asked my other developer to work on a separate branch and submit curriculum changes only, preferably as JSON or a standalone curriculum module. I will validate and integrate the content with them.

## Current format
The app currently reads the courses array in `index.html`.
- Subject fields: id, name, icon, desc, lessons.
- Lesson fields: id, title, goal, concept, example, questions.
- Each MCQ is a tuple [question, choicesArray, correctIndex, explanation], with a zero-based correctIndex.

I expect plain text only because the legacy renderer interpolates trusted authored content. I will review imported text and escape or sanitize untrusted content before exposing it.

## My integration constraints
I need stable, unique ASCII slug IDs. Existing quiz records use lesson ID plus question index, so published questions should not be reordered or replaced in place. Materially changed assessments need a new lesson ID/version. Preserve f1 or update its classroom link. The diagnostic uses the first question per subject.

I want checked arithmetic, accurate explanations, correct answer indices and genuine records of AI prompts, models, source attribution and human review. I do not want fabricated feedback.

I am maintaining `auth-config.js`, `learning-extras.js`, `welcome.css`, `decision-engine.js`, `decision-lab.js`, `decision-lab.css` and the core UI separately from lesson creation. The Case Lab is independent of the curriculum. I will test larger subject paths on mobile during integration.
