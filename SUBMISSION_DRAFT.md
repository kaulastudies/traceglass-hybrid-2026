# TraceGlass Hybrid — submission checkpoint

As of 27 November 2026 IST: draft, not submitted. Deadline: 1 December 2026, 03:30 IST.

Tagline: Compare device and cloud AI using the same tasks, inspectable evidence, and explicit consent.

- Working app: https://kaulastudies.github.io/traceglass-hybrid-2026/
- Source: https://github.com/kaulastudies/traceglass-hybrid-2026/tree/feat/hybrid-evidence-workbench
- License: MIT in the same branch.
- Draft: https://devpost.com/software/traceglass-hybrid
- Story: DEVPOST_STORY.md
- Evidence and limitations: VALIDATION.md
- Demo plan: DEMO_SCRIPT.md

## Completed

Dedicated Firebase Spark project, web app, Gemini Developer API, production App Check registration and AI Logic enforcement. Configured GitHub Pages deployment. Real cloud batches retained with raw output and source metadata. Thirty-five automated checks pass; latest npm audit found zero known vulnerabilities. No billing/trial enabled.

The structured cloud batch produced eight valid outputs, eight matching status/action pairs, five exact-rubric passes and three minimal-citation failures. Do not describe this as eight complete passes. Do not describe scorer fixtures as model results.

## Required finish work

1. Inspect Chrome Broker State and resolve the model-availability blocker, then verify actual ON_DEVICE generation. The user already enabled the flag and relaunched. Readiness confirms the API exists but English text-only availability is unavailable; do not infer missing flags from the SDK's generic error.
2. Preserve the full device evidence and compare like-for-like cases without hiding failures.
3. Record and inspect a real working demo, maximum three minutes; publish a public/unlisted YouTube or Vimeo URL.
4. Update the final story to match observed device and cloud behavior. Fill the required video field and review all Devpost fields.
5. Obtain action-time confirmation for any binding final contest agreement, submit, and verify the confirmation screen.

No other hackathon repository, deployment or submission is in scope.
