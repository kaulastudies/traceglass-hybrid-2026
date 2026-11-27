import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getAI, getGenerativeModel, GoogleAIBackend, InferenceMode } from 'firebase/ai';
import { DEVICE_CREATE_OPTIONS } from './device-readiness.js';
import { OUTPUT_SCHEMA, OUTPUT_SCHEMA_VERSION } from './output-schema.js';
import { assertMode } from './core.js';
import { InferenceEvidenceError, extractResponseEvidence } from './inference-evidence.js';

export const CLOUD_MODEL = 'gemini-3.5-flash-lite';
let ai;
export function configured() {
  return ['VITE_FIREBASE_API_KEY','VITE_FIREBASE_PROJECT_ID','VITE_FIREBASE_APP_ID','VITE_RECAPTCHA_SITE_KEY'].every(key => Boolean(import.meta.env[key]));
}
function beginDeviceInitialization(model, mode, progress) {
  if (mode === 'ONLY_IN_CLOUD') return Promise.resolve({ok:true,status:'not_required',durationMs:0,error:null});
  const started = performance.now();
  const failure = error => ({ok:false,status:'failed',durationMs:performance.now()-started,error:String(error?.message??error)});
  try {
    // Invoke immediately within the Run-button activation.
    return Promise.resolve(model.initializeDeviceModel(progress)).then(
      () => ({ok:true,status:'ready',durationMs:performance.now()-started,error:null}), failure
    );
  } catch (error) { return Promise.resolve(failure(error)); }
}
export function createRunner(mode, consent, progress = () => {}) {
  assertMode(mode, consent);
  if (!configured()) throw new Error('Live inference needs a new, dedicated Firebase project. See Setup; no existing project is used.');
  if (import.meta.env.VITE_FIREBASE_PROJECT_ID !== 'traceglass-hybrid-2026') throw new Error('Project boundary: this deployment must use traceglass-hybrid-2026.');
  if (!ai) {
    const app=initializeApp({apiKey:import.meta.env.VITE_FIREBASE_API_KEY,projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID,appId:import.meta.env.VITE_FIREBASE_APP_ID},'traceglass-hybrid');
    if(import.meta.env.DEV && ['localhost','127.0.0.1'].includes(location.hostname) && import.meta.env.VITE_APPCHECK_DEBUG==='true') self.FIREBASE_APPCHECK_DEBUG_TOKEN=true;
    initializeAppCheck(app,{provider:new ReCaptchaEnterpriseProvider(import.meta.env.VITE_RECAPTCHA_SITE_KEY),isTokenAutoRefreshEnabled:true});
    ai=getAI(app,{backend:new GoogleAIBackend()});
  }
  const model=getGenerativeModel(ai,{mode:InferenceMode[mode],inCloudParams:{model:CLOUD_MODEL,generationConfig:{temperature:0,maxOutputTokens:256,responseMimeType:'application/json',responseSchema:OUTPUT_SCHEMA}},onDeviceParams:{createOptions:DEVICE_CREATE_OPTIONS,promptOptions:{responseConstraint:OUTPUT_SCHEMA}}});
  const initialization=beginDeviceInitialization(model,mode,progress);
  let firstRun=true;
  return {
    async run(prompt) {
      const includeInitialization=firstRun; firstRun=false;
      const setup=await initialization;
      const metrics={outputSchemaVersion:OUTPUT_SCHEMA_VERSION,initializationMs:includeInitialization?setup.durationMs:0,initializationStatus:setup.status,initializationError:setup.error,generationMs:0,generationStarted:false};
      if(!setup.ok && mode==='ONLY_ON_DEVICE') throw new InferenceEvidenceError('DEVICE_INITIALIZATION_ERROR',setup.error,{
        ...metrics,actualSource:'UNKNOWN',sourceVerified:false,modeContractSatisfied:false,rawOutput:null,usage:null,providerResponse:null
      });
      const started=performance.now(); metrics.generationStarted=true;
      let result;
      try { result=await model.generateContent(prompt); }
      catch(error) { throw new InferenceEvidenceError('GENERATION_REQUEST_ERROR',String(error?.message??error),{
        ...metrics,generationMs:performance.now()-started,actualSource:'UNKNOWN',sourceVerified:false,modeContractSatisfied:false,rawOutput:null,usage:null,providerResponse:null
      }); }
      metrics.generationMs=performance.now()-started;
      return extractResponseEvidence(result.response,mode,metrics);
    }
  };
}
