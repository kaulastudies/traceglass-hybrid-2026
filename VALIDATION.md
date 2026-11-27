# Validation — 27 November 2026 IST

| Gate | Status | Evidence |
| --- | --- | --- |
| Isolated project | PASS | Only traceglass-hybrid-2026 repository, Firebase project and Pages deployment used |
| Production build | PASS | Configured build and deployment in [workflow 45938676331](https://github.com/kaulastudies/traceglass-hybrid-2026/actions/runs/45938676331) |
| Automated checks | PASS | 35 tests passed, 0 failed; unconfigured production bundle tested before configured production build |
| Dependency audit | PASS | npm audit: 0 known vulnerabilities at commit 688e4fa; transitive grpc override 1.13.6 |
| Scorer controls | PASS | Eight reference controls accepted, unsupported controls rejected; these are not model runs |
| Consent and evidence | PASS (automated plus browser) | Cloud requires consent; source contracts, malformed output and infrastructure failures remain distinct |
| Firebase | CONFIGURED | Dedicated project and TraceGlass Web app, Gemini Developer API, Spark plan; no billing/trial enabled |
| App Check | REGISTERED / ENFORCED | Production reCAPTCHA Enterprise web key restricted to kaulastudies.github.io; AI Logic Basic enforcement displayed |
| Live deployment | PASS | [GitHub Pages](https://kaulastudies.github.io/traceglass-hybrid-2026/), Actions deploys existing feature branch |
| First cloud batch | OBSERVED | Eight actual IN_CLOUD responses, eight INVALID_OUTPUT because responses used Markdown fences; retained in first-live-batch evidence |
| Structured cloud batch | OBSERVED | Eight valid JSON responses, five exact-rubric PASS, three FAIL solely for extra citation IDs; all eight status/action pairs matched |
| On-device initialization | BLOCKED | Local LanguageModel API unavailable (AI/api-not-enabled); generationStarted false, source UNKNOWN |
| On-device generation | NOT VERIFIED | API exposed; English text availability is unavailable after flag enable/relaunch; Broker State reports insufficient install storage and ServiceCrash capability classification |
| Source authenticity | LIMITED | SDK metadata and unsigned client records; no independent attestation |
| Demo video | NOT RECORDED | Shot list prepared; genuine device run required before hybrid recording |
| Devpost | DRAFT, NOT SUBMITTED | Final video, on-device evidence and final review remain |

## Live evidence and interpretation

- [First live batch](evidence/2026-11-27-first-live-batch.json): build 55ee8fa, one device initialization failure and eight cloud responses rejected by the strict JSON parser. Raw responses were retained.
- [Structured cloud batch](evidence/2026-11-27-structured-cloud-batch.json): build 28c33f1, shared JSON schema enabled for cloud and device. Cases TG01, TG04, TG05, TG06 and TG07 passed. TG02, TG03 and TG08 cited e1 in addition to the minimal reference e2.

The latter three failures measure exact minimal-citation agreement. They do not demonstrate incorrect status/action classification or fabricated evidence. The reference grader was not relaxed after seeing these results. These eight selected cases are not a general accuracy estimate, model ranking or latency benchmark.

Evidence was copied from the live application's visible attempt records. It includes raw outputs, SDK source metadata, prompt/dataset digests, build commit and timings. It is not a signed provider attestation. Downloads were triggered, but the downloaded files were not independently inspected.

## Reproduction

Use Node 24, run npm ci, then npm run build and npm test with VITE configuration absent for the missing-configuration UI tests. Build the deployed bundle separately with the dedicated Firebase web configuration and production App Check key. The Pages workflow performs both steps and an audit gate.

For the device model, follow [Firebase's hybrid web setup](https://firebase.google.com/docs/ai-logic/hybrid/web/get-started): apply any required setup for the installed Chrome version, then use the app's Check device readiness control. On this machine, flag enable/relaunch is already complete. Chrome's next official troubleshooting step is Broker State at chrome://on-device-internals. Hardware, storage and model availability may still block initialization; record any actual error. Do not replace a blocked device run with a fixture or cloud result.

After a successful device batch, retain its full records, run a comparable cloud batch if needed, record the working application and complete the submission review. Final contest agreement acceptance requires the submitter's confirmation.

## Device compatibility investigation

The user enabled the flag and relaunched Chrome; the deployed app still failed before generation. Chrome's official Prompt API playground also reported the device unavailable. This does not by itself distinguish hardware, storage, policy or requested-modality restrictions.

Firebase's Chrome adapter defaults to English text plus image inputs. TraceGlass only sends English text, so its createOptions now explicitly request English text input/output. A no-inference readiness control compares text-only availability with text-plus-image availability and distinguishes a missing API from an exposed API reporting unavailable. It does not claim to identify the underlying hardware/policy cause. Source: https://github.com/firebase/firebase-js-sdk/blob/main/packages/ai/src/methods/chrome-adapter.ts

The compatibility change passed CI: 35 tests, configured build/deploy, and zero known dependency vulnerabilities. A live readiness check confirmed secureContext true, apiPresent true, textAvailability unavailable and textAndImageAvailability unavailable. The multimodal default was unnecessary but was not the remaining blocker. See [raw readiness observation](evidence/2026-11-27-device-readiness.json). A successful device generation is still required.

## Broker State supplied by the submitter — 27 November 2026

This is a user-supplied diagnostic report, not a direct browser-tool observation. Personal filesystem paths are omitted.

- Manifest loaded; feature flag, enterprise policy and user-setting checks all true.
- Performance class: ServiceCrash; device capable: false; possible capabilities empty.
- Detected VRAM: 0 MiB against a reported 3000 MiB threshold. This does not establish that the physical machine has no GPU; capability detection itself failed.
- Install storage: 12720 MiB free against 20480 MiB required, a shortfall of 7760 MiB (7.58 GiB). Retention storage check passes.
- Assets and models empty; prompt_api reported Not Supported. Current model crash count is 0/3, distinct from the ServiceCrash performance classification.

No further flag toggling is justified by this report. First make adequate space on the Chrome-profile volume without deleting project/submission files. Separately inspect Chrome graphics acceleration and GPU diagnostics and verify the CPU/RAM configuration before selecting a supported backend. Freeing disk alone may not resolve ServiceCrash. No eligibility override, billing upgrade or unrelated-project change has been made. Successful on-device generation remains unverified.
