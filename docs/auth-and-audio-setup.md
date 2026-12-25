# Email login and read-aloud setup

## Current status
Frontend account flow, voice controls and SQL schema are committed. Dedicated project qlysuywoyvfbkqvqykke is configured in the frontend. Database migration has been applied and RLS/grants verified. Email redirect settings and actual delivery still require verification.

## Supabase configuration
1. Create/select a dedicated project in the appropriate organization (confirm any cost).
2. The schema in `supabase/setup.sql` has already been applied to the dedicated project; do not rerun it. It creates a user-owned progress table with explicit grants and row-level security policies. Test with two separate accounts before opening access.
3. Enable Email authentication; use the Magic Link template (default). Set Site URL to the verified production origin and add the exact callback URL to Authentication > URL Configuration. For this prototype, the expected origin is https://prompted2026iimb.vercel.app; verify it first. Configure custom SMTP for real learners: Supabase's built-in email service is restricted and rate-limited.
4. Put only the project URL and publishable key in `auth-config.js`. Never expose secret or service-role keys. Redeploy.
5. Test sign-in via email link, persistence after reload, two-device sync, conflict handling, sign-out, and cross-user RLS isolation. Account progress is separate from temporary in-memory guest progress; no automatic upload or guest import. Guest progress disappears on refresh or exit. Older stored guest data is not read or erased. Concurrent updates are detected using revision checks; manual export/load is offered on conflict. Unsaved changes are held in memory; sign-out blocks on pending saves. This is formative progress, not tamper-proof grading.
6. Provide a privacy notice before a real student pilot, including retention, deletion requests and consent.

## Narration
Read lesson, question (including choices), guidebook, flashcard, and quiz feedback buttons use browser speech synthesis. The default selects an available English voice with a slower rate and lower pitch; users may choose another installed voice. This is a generic mentor-style voice, not the original actor or a voice clone. Speech is user-initiated and stops when navigating. Voice availability and pronunciation vary across browsers; test Chrome, Edge, Safari and mobile. Some device voices may use their platform's online speech service.

## Testing status
JavaScript syntax checked. Project is active. RLS is enabled, three ownership policies are installed, anon SELECT is denied, and the security advisor returned no lints. Cross-user runtime testing, auth redirect settings, email delivery and browser playback are not yet verified.

### Wise elder narration tuning
The default voice now ranks English natural/neural/enhanced voices and suitable male narrator voices above basic synthetic options where the device exposes them. It uses a measured pace and moderated low pitch, with different settings for high-quality voices versus standard voices to avoid harsh digital pitch shifting. A Preview voice button allows comparisons. A new preference key applies the new default without changing learning data. Browser speech synthesis cannot guarantee an elderly male timbre on every device; a consistent studio-quality generic elder voice would require an external speech provider. No movie actor voice clone is used.
