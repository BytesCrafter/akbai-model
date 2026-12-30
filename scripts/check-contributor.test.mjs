import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contentProblems, pathProblems, manifestProblems, checkEntries } from './check-contributor.mjs';

const schema = JSON.parse(readFileSync(new URL('../datasets/manifest.schema.json',import.meta.url),'utf8'));
const example = JSON.parse(readFileSync(new URL('../datasets/manifests/example.discovery.json',import.meta.url),'utf8'));
const approved = {
  ...example, status:'approved', license_status:'verified', data_class:'synthetic', source_revision:'fixture-r1',
  retrieved_at:'2026-01-01T00:00:00Z', sha256:'a'.repeat(64), review_role:'fixture reviewer', review_reference:'test-fixture'
};
test('blocks model/corpus and secret paths without blocking metadata', () => {
  for (const path of ['models/fixture.gguf','raw-quarantine/fixture.txt','.env.local','data/test.jsonl','keys/a.pem']) {
    assert.ok(pathProblems(path).length);
  }
  assert.deepEqual(pathProblems('datasets/manifests/example.discovery.json'),[]);
  assert.deepEqual(pathProblems('.env.example'),[]);
});
test('detects fabricated secret and PII-like fixtures without exposing values', () => {
  const fake = 'gh' + 'p_' + 'x'.repeat(30);
  assert.deepEqual(contentProblems(Buffer.from(fake)),['github-token']);
  const marker = '{"email":"' + 'synthetic' + '@' + 'example.invalid"}';
  assert.deepEqual(contentProblems(Buffer.from(marker)),['possible-personal-data']);
  assert.deepEqual(contentProblems(Buffer.from([0,1,2])),['binary-or-opaque-content']);
  assert.deepEqual(contentProblems(Buffer.from('synthetic metadata')),[]);
});
test('checks metadata and independent approval evidence', () => {
  assert.deepEqual(manifestProblems(example,schema),[]);
  assert.deepEqual(manifestProblems(approved,schema),[]);
  assert.ok(manifestProblems({...approved,source_revision:null},schema).includes('approval-evidence'));
  assert.ok(manifestProblems({...approved,rights:{...approved.rights,train:'unknown'}},schema).includes('rights-enum'));
  assert.ok(manifestProblems({...approved,effective_from:'2026-02-30'},schema).includes('effective-date'));
  assert.ok(manifestProblems({...approved,unknown:'fixture'},schema).includes('unknown-manifest-field'));
});
test('flags duplicate metadata IDs and unsupported mode', () => {
  const fixture = Buffer.from(JSON.stringify(example));
  const findings = checkEntries([
    { path:'datasets/manifests/a.json',buffer:fixture,mode:'100644' },
    { path:'datasets/manifests/b.json',buffer:fixture,mode:'100644' },
    { path:'linked',buffer:Buffer.alloc(0),mode:'120000' }
  ],schema);
  assert.ok(findings[0].rules.includes('duplicate-manifest-id'));
  assert.ok(findings[1].rules.includes('unsupported-file-mode'));
});
