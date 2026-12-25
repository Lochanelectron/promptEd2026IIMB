# My authentication and narration setup

## Current status
I connected my frontend to the dedicated Supabase project `qlysuywoyvfbkqvqykke`. The progress schema in `supabase/setup.sql` has already been applied; it should not be rerun. Database checks confirmed RLS, three ownership policies, authenticated access, no anonymous SELECT access and no security advisor lints. I have not yet verified cross-user runtime isolation, email redirects, delivery or browser playback.

## My remaining authentication checklist
1. Confirm the production Vercel origin (currently expected to be https://prompted2026iimb.vercel.app).
2. Set that origin as the Supabase Site URL and allow the exact callback URL under Authentication > URL Configuration. Confirm email authentication and the magic-link template.
3. Configure custom SMTP before inviting real learners, because Supabase's built-in service is restricted and rate-limited.
4. Keep only the project URL and publishable key in `auth-config.js`; never commit service-role or secret keys.
5. Test email sign-in, reload persistence, two-device sync, conflicts, sign-out and RLS isolation using two test accounts.
6. Provide an appropriate privacy notice covering data retention, consent and deletion requests before the pilot.

I keep account progress separate from temporary guest progress. Guest progress exists in page memory only; it is not automatically uploaded or restored. Older browser-stored guest data is not read or erased. Revision checks detect concurrent cloud updates, and the interface offers export/load options on conflict. Unsaved changes stay in memory; sign-out blocks on pending saves. I use these records for formative learning, not tamper-proof grading.

## My narration design
I added read-aloud controls to lessons, questions and choices, guidebooks, flashcards and feedback. I use browser speech synthesis with user-initiated playback and cancellation when navigating.

I prefer a slower, softer and deeper elder-style narrator. I rank available natural/neural/enhanced English voices and suitable male voices, tune pitch and rate, and provide a Preview voice button. I use a separate preference key for the updated default so learning data is unaffected.

The speech is not a clone of the movie actor. I cannot guarantee an elderly male timbre across devices, and some platform voices may use an online service. I still need to test playback across Chrome, Edge, Safari and mobile. A more consistent studio-quality generic mentor voice would require an external speech provider.
