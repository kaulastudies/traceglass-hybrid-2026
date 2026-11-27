## Inspiration

Hybrid inference changes where a model runs, but developers still need to check whether its answers follow the records. A plan to fix an issue is not proof of a fix. A timeout leaves the outcome uncertain. A later report can reopen a case that looked resolved.

TraceGlass Hybrid turns that question into eight original, fictional support cases that a developer can inspect in a browser.

## What it does

The workbench offers device-only, device-preferred and cloud-only inference through Firebase AI Logic. Cloud-capable modes require explicit consent for the displayed synthetic records. Each answer is checked against a frozen reference: outcome, next action and a minimal set of supporting record IDs.

The evidence view keeps the raw response, actual source reported by the SDK, setup and generation timings, verdict, build commit and prompt/data digests. Infrastructure failures remain separate from scored model outputs. A clearly labeled reference check tests the scorer and never counts as an AI run.

## How it is built

JavaScript, Vite and the Firebase JavaScript SDK, using Firebase AI Logic and enforced App Check. The dedicated Firebase project runs on Spark. A production reCAPTCHA web key is restricted to the deployment domain. GitHub Actions checks, builds and deploys the public application.

Cloud and device requests share a JSON output schema. The eight cases include confirmed resolution, an incomplete plan, missing acknowledgement, conflicting records, an embedded instruction, reopening after success, absent evidence and independent confirmation. The project has its own MIT-licensed repository and uses no production support records.

## Challenges and observed results

The first cloud batch returned real model responses inside Markdown fences, which the strict parser rejected. We preserved those failures and added structured-output constraints through the SDK.

The next cloud batch returned valid JSON for all eight cases. Every status and next-action pair matched the reference. Five responses passed the complete rubric; three cited an extra record and failed the strict minimal-evidence check. That is a citation-set mismatch, not evidence that the outcome was wrong. The raw records and the earlier failures are published in the repository.

Thirty-five automated checks pass, and the latest dependency audit reports zero known vulnerabilities. App Check and live cloud inference are verified. After enabling the Chrome flag and relaunching, a live readiness check confirms the LanguageModel API is exposed, but Chrome reports the model unavailable for both English text-only and text-plus-image input. We removed the SDK's unnecessary image requirement; the remaining device eligibility or provisioning cause is still unresolved. Successful device generation remains unverified. The demo video and final submission are still pending.

## What we learned

A useful comparison needs to preserve the inconvenient results. A valid answer can fail an overly strict citation rule; an infrastructure error should not become a model-quality score. Source metadata also needs to remain visible: a requested device mode is not proof that a device model answered.

Eight selected controls help inspect these specific behaviors. They do not establish a general model ranking, and unsigned client records are not independent attestations.

## What's next

Resolve Chrome's model availability blocker, verify actual on-device generation, preserve a comparable device batch, and record the working hybrid demo before final submission.
