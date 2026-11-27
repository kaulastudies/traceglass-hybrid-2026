import test from 'node:test';
import assert from 'node:assert/strict';
import { sourceContract, extractResponseEvidence } from '../src/inference-evidence.js';
const response=(inferenceSource,text='{"status":"unknown"}')=>({inferenceSource,usageMetadata:{totalTokenCount:12},modelVersion:'test-model-version',candidates:[{finishReason:'STOP'}],text:()=>text});
test('exclusive modes reject the opposite inference source',()=>{
  assert.equal(sourceContract('ONLY_ON_DEVICE','IN_CLOUD').code,'SOURCE_CONTRACT_ERROR');
  assert.equal(sourceContract('ONLY_IN_CLOUD','ON_DEVICE').code,'SOURCE_CONTRACT_ERROR');
  for(const source of ['ON_DEVICE','IN_CLOUD']) assert.equal(sourceContract('PREFER_ON_DEVICE',source).code,null);
});
test('unknown source retains output but cannot be verified',()=>{
  assert.throws(()=>extractResponseEvidence(response(undefined),'ONLY_ON_DEVICE'),error=>{
    assert.equal(error.code,'SOURCE_UNVERIFIED');
    assert.equal(error.evidence.actualSource,'UNKNOWN');
    assert.equal(error.evidence.sourceVerified,false);
    assert.equal(error.evidence.rawOutput,'{"status":"unknown"}'); return true;
  });
});
test('source mismatch retains provider evidence',()=>{
  assert.throws(()=>extractResponseEvidence(response('on_device'),'ONLY_IN_CLOUD'),error=>{
    assert.equal(error.code,'SOURCE_CONTRACT_ERROR');
    assert.equal(error.evidence.actualSource,'ON_DEVICE');
    assert.equal(error.evidence.modeContractSatisfied,false);
    assert.equal(error.evidence.providerResponse.modelVersion,'test-model-version'); return true;
  });
});
test('blocked extraction preserves provider metadata as a model-output error',()=>{
  const blocked={inferenceSource:'in_cloud',promptFeedback:{blockReason:'SAFETY'},text(){throw new Error('Response blocked');}};
  assert.throws(()=>extractResponseEvidence(blocked,'ONLY_IN_CLOUD'),error=>{
    assert.equal(error.code,'MODEL_OUTPUT_ERROR');
    assert.equal(error.evidence.actualSource,'IN_CLOUD');
    assert.equal(error.evidence.providerResponse.promptFeedback.blockReason,'SAFETY');
    assert.equal(error.evidence.rawOutput,null); return true;
  });
});
test('successful output retains separate timings and runner API',()=>{
  const r=extractResponseEvidence(response('in_cloud'),'ONLY_IN_CLOUD',{initializationMs:0,generationMs:321,generationStarted:true});
  assert.equal(r.source,'IN_CLOUD'); assert.equal(r.text,'{"status":"unknown"}');
  assert.equal(r.usage.totalTokenCount,12); assert.equal(r.generationMs,321); assert.equal(r.modeContractSatisfied,true);
});
test('provider metadata is copied without mutable references',()=>{
  const original=response('in_cloud'),r=extractResponseEvidence(original,'ONLY_IN_CLOUD');
  original.candidates[0].finishReason='changed'; assert.equal(r.providerResponse.candidates[0].finishReason,'STOP');
});
