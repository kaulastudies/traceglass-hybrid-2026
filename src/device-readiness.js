// TraceGlass uses English text only. Firebase otherwise defaults to text + image.
export const DEVICE_CREATE_OPTIONS = {
  expectedInputs: [{ type: 'text', languages: ['en'] }],
  expectedOutputs: [{ type: 'text', languages: ['en'] }]
};

// This checks capabilities only: no prompt, session creation, model download or cloud call.
export async function inspectDeviceReadiness(environment = globalThis) {
  const report = {
    checkedAt: new Date().toISOString(),
    secureContext: environment.isSecureContext === true,
    apiPresent: typeof environment.LanguageModel?.availability === 'function',
    requestedOptions: DEVICE_CREATE_OPTIONS,
    textAvailability: null,
    textAndImageAvailability: null,
    errors: []
  };
  if (!report.secureContext || !report.apiPresent) return report;
  for (const [key, options] of [
    ['textAvailability', DEVICE_CREATE_OPTIONS],
    ['textAndImageAvailability', {
      expectedInputs: [...DEVICE_CREATE_OPTIONS.expectedInputs, { type: 'image' }],
      expectedOutputs: DEVICE_CREATE_OPTIONS.expectedOutputs
    }]
  ]) {
    try { report[key] = await environment.LanguageModel.availability(options); }
    catch (error) { report.errors.push({ check: key, message: String(error?.message ?? error) }); }
  }
  return report;
}

export function explainDeviceReadiness(report) {
  if (!report.secureContext) return 'Device AI needs a secure HTTPS page or localhost.';
  if (!report.apiPresent) return 'Chrome does not expose the LanguageModel API to this page. Check browser support and policy.';
  const state = report.textAvailability;
  if (state === 'available') return 'The English text model is ready. Run device-only to verify actual inference.';
  if (state === 'downloadable') return 'The English text model can be downloaded. Run device-only to start Chrome’s model download.';
  if (state === 'downloading') return 'Chrome is downloading the English text model. Run device-only to wait for it.';
  if (state === 'unavailable') return 'Chrome exposes the API but reports the English text model unavailable. Check Chrome Broker State for hardware, storage, download or policy details; a flag restart alone may not resolve this.';
  return 'Chrome did not return a recognized readiness state. Inspect the diagnostic details.';
}
