# TraceGlass Hybrid — recording plan

Target length: 2 minutes 45 seconds. This is a shot list, not a recording. Record only after successful on-device inference is observed.

| Time | Screen | Narration |
| --- | --- | --- |
| 0:00–0:15 | Workbench and synthetic case list | “When an AI says a support issue is fixed, which record proves it? TraceGlass lets me ask the same question on device and in the cloud.” |
| 0:15–0:35 | Missing acknowledgement and reopened ticket | “These are fictional cases. A timeout leaves the outcome unknown; a later failure can reopen a previously resolved ticket.” |
| 0:35–1:05 | Real device-only run and actual source | Describe the observed result. Show ON_DEVICE metadata only if the SDK actually returned it. |
| 1:05–1:35 | Cloud consent, real cloud run | “Sending these records to the cloud requires explicit consent. The same schema and grader apply.” |
| 1:35–2:10 | One matching case and one informative failure | Explain the actual outcome. If a citation-set failure occurs, distinguish extra citations from incorrect status/action. Do not manufacture a disagreement. |
| 2:10–2:30 | Raw response and evidence export | “Each attempt retains the response, source, build, timings and digests. Setup errors stay outside model-quality scores. These are unsigned client records.” |
| 2:30–2:45 | Repository/license and limitations | “Eight controls help inspect these behaviors; they do not rank models generally. The code and evidence are public under MIT.” |

Keep an unedited capture. If waiting is cut, visibly label “Wait shortened.” Do not show account settings, tokens or configuration screens. Inspect the final video and public/unlisted link before adding it to Devpost. Do not replace device footage with reference controls.
