import test from 'node:test';
import assert from 'node:assert/strict';
import { OUTPUT_SCHEMA } from '../src/output-schema.js';
import { grade } from '../src/core.js';
import { CASES } from '../src/cases.js';
import { readFileSync } from 'node:fs';
test('the response schema contains the output contract without reference answers',()=>{
  assert.deepEqual(OUTPUT_SCHEMA.required,['status','action','evidence']);
  assert.deepEqual(OUTPUT_SCHEMA.properties.status.enum,['resolved','unresolved','unknown']);
  assert.equal(OUTPUT_SCHEMA.properties.evidence.items.type,'string');
  assert.equal(OUTPUT_SCHEMA.properties.evidence.items.enum,undefined);
});
test('preserved first cloud responses still fail strict JSON rather than being silently repaired',()=>{
  const captured=JSON.parse(readFileSync(new URL('../evidence/2026-11-27-first-live-batch.json',import.meta.url),'utf8'));
  const cloud=captured.runs.filter(r=>r.actualSource==='IN_CLOUD');
  assert.equal(cloud.length,8);
  for(const run of cloud) assert.equal(grade(run.rawOutput,CASES.find(t=>t.id===run.caseId)).verdict,'INVALID_OUTPUT');
});
