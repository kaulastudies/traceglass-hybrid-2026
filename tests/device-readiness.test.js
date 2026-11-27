import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectDeviceReadiness,explainDeviceReadiness} from '../src/device-readiness.js';

test('readiness never creates a session, prompts, or requires cloud configuration',async()=>{
  const calls=[];
  const report=await inspectDeviceReadiness({isSecureContext:true,LanguageModel:{
    availability:async options=>{calls.push(options);return options.expectedInputs.length===1?'downloadable':'unavailable';},
    create:()=>{throw new Error('A readiness probe must not download or create sessions');}
  }});
  assert.deepEqual(calls[0],{expectedInputs:[{type:'text',languages:['en']}],expectedOutputs:[{type:'text',languages:['en']}]});
  assert.equal(report.textAvailability,'downloadable');
  assert.equal(report.textAndImageAvailability,'unavailable');
  assert.match(explainDeviceReadiness(report),/can be downloaded/);
});
test('missing API and unavailable model are distinct diagnostic states',async()=>{
  const missing=await inspectDeviceReadiness({isSecureContext:true});
  const unavailable=await inspectDeviceReadiness({isSecureContext:true,LanguageModel:{availability:async()=> 'unavailable'}});
  assert.equal(missing.apiPresent,false);
  assert.equal(unavailable.apiPresent,true);
  assert.match(explainDeviceReadiness(missing),/does not expose/);
  assert.match(explainDeviceReadiness(unavailable),/exposes the API but/);
});
test('capability errors remain visible instead of being inferred as missing flags',async()=>{
  const report=await inspectDeviceReadiness({isSecureContext:true,LanguageModel:{availability:async()=>{throw new Error('Policy prevented availability');}}});
  assert.equal(report.textAvailability,null);
  assert.equal(report.errors.length,2);
  assert.equal(report.errors[0].message,'Policy prevented availability');
  assert.match(explainDeviceReadiness(report),/did not return a recognized/);
});
test('insecure contexts do not invoke the model API',async()=>{
  const report=await inspectDeviceReadiness({isSecureContext:false,LanguageModel:{availability:()=>{throw new Error('Should not run');}}});
  assert.equal(report.errors.length,0);
  assert.equal(report.textAvailability,null);
  assert.match(explainDeviceReadiness(report),/secure HTTPS/);
});
