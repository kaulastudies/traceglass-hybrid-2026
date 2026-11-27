import { normalizeSource } from './core.js';

export class InferenceEvidenceError extends Error {
  constructor(code, message, evidence = {}) {
    super(message);
    this.name = 'InferenceEvidenceError';
    this.code = code;
    this.evidence = evidence;
  }
}
export function sourceContract(mode, source) {
  if (!['ON_DEVICE', 'IN_CLOUD'].includes(source)) return {
    sourceVerified: false, modeContractSatisfied: false,
    code: 'SOURCE_UNVERIFIED', message: 'The provider did not identify a recognized inference source.'
  };
  const expected = mode === 'ONLY_ON_DEVICE' ? 'ON_DEVICE' : mode === 'ONLY_IN_CLOUD' ? 'IN_CLOUD' : null;
  if (expected && source !== expected) return {
    sourceVerified: true, modeContractSatisfied: false,
    code: 'SOURCE_CONTRACT_ERROR', message: `Expected ${expected}; provider reported ${source}.`
  };
  return { sourceVerified: true, modeContractSatisfied: true, code: null, message: null };
}
function jsonCopy(value) {
  if (value == null) return null;
  try { return JSON.parse(JSON.stringify(value)); }
  catch { return { captureError: 'Provider field was not JSON serializable.' }; }
}
export function extractResponseEvidence(response, mode, metrics = {}) {
  const source = normalizeSource(response?.inferenceSource);
  const contract = sourceContract(mode, source);
  const providerResponse = {
    inferenceSource: response?.inferenceSource ?? null,
    modelVersion: response?.modelVersion ?? null,
    responseId: response?.responseId ?? null,
    usageMetadata: jsonCopy(response?.usageMetadata),
    promptFeedback: jsonCopy(response?.promptFeedback),
    candidates: jsonCopy(response?.candidates)
  };
  let rawOutput = null, outputError = null;
  try {
    rawOutput = response.text();
    if (typeof rawOutput !== 'string') {
      rawOutput = null; outputError = 'Provider text extraction did not return a string.';
    } else if (!rawOutput.trim()) outputError = 'Provider returned no usable text.';
  } catch (error) { outputError = String(error?.message ?? error); }
  const evidence = {
    ...metrics, actualSource: source, sourceVerified: contract.sourceVerified,
    modeContractSatisfied: contract.modeContractSatisfied, rawOutput,
    usage: providerResponse.usageMetadata, providerResponse, outputError
  };
  if (contract.code) throw new InferenceEvidenceError(contract.code, contract.message, evidence);
  if (outputError) throw new InferenceEvidenceError('MODEL_OUTPUT_ERROR', outputError, evidence);
  return { ...evidence, text: rawOutput, source };
}
