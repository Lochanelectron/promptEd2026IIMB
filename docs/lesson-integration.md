# Lesson developer handoff
Please work on a separate branch and submit curriculum changes only. Existing courses and lesson content have not been changed. The app currently reads the courses array in index.html. Prefer delivering JSON or a standalone curriculum module, which we will validate and wire into the loader together.

Current subject fields: id, name, icon, desc, lessons. Lesson fields: id, title, goal, concept, example, questions. Each MCQ is a tuple [question, choicesArray, correctIndex, explanation] with zero-based correctIndex. Plain text only; the legacy renderer interpolates trusted authored content. Review imported text before integration; sanitize or escape untrusted text.

Keep IDs unique and stable ASCII slugs. Existing quiz records use lesson ID plus question index, so do not reorder or replace published questions in place; use a new lesson ID/version for materially changed assessment. Preserve f1 or update the classroom link. Diagnostic uses the first question per subject. Check arithmetic, explanations and correct indices. Record actual GenAI prompts, model, source attribution and human review. Do not invent feedback.

Avoid editing auth-config.js, learning-extras.js, welcome.css, decision-engine.js, decision-lab.js, decision-lab.css, and core UI. Case lab is independent of lesson content. Test larger subject paths on mobile during integration.