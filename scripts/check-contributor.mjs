import { execFileSync } from 'node:child_process';
import { readFileSync, lstatSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const maxBytes = 1024 * 1024;
const root = fileURLToPath(new URL('..', import.meta.url));
const prohibitedPath = /(?:^|\/)(?:raw-quarantine|processed|splits|indexes|runs|artifacts|checkpoints|logs|\.venv|node_modules)(?:\/|$)|(?:^|\/)\.env(?:\.|$)|\.(?:key|pem|pfx|safetensors|gguf|bin|pt|pth|ckpt|parquet|arrow|jsonl)$/i;
const allowedExample = /(?:^|\/)\.env\.example$/i;

// Report rule names only, never captured values.
const secretRules = [
  ['private-key', /-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----/],
  ['github-token', /(?:gh[pousr]_[A-Za-z0-9]{24,}|github_pat_[A-Za-z0-9_]{24,})/],
  ['aws-access-key', /(?:AKIA|ASIA)[A-Z0-9]{16}/],
  ['api-token', /(?:sk-(?:proj-)?[A-Za-z0-9_-]{24,})/],
  ['possible-personal-data', /"(?:email|phone_number|personal_email|government_id|sss_number|philhealth_number|tin|employee_email)"\s*:\s*"(?:[^"\s@]+@[^"\s@]+\.[^"\s@]+|\+?[0-9][0-9 -]{7,})"/i]
];

export function pathProblems(path) {
  return prohibitedPath.test(path) && !allowedExample.test(path)
    ? ['prohibited-source-path'] : [];
}

export function contentProblems(buffer) {
  if (buffer.length > maxBytes) return ['file-size-limit'];
  if (buffer.includes(0)) return ['binary-or-opaque-content'];
  let value;
  try { value = new TextDecoder('utf-8', { fatal: true }).decode(buffer); }
  catch { return ['non-utf8-content']; }
  return secretRules.filter(([, rule]) => rule.test(value)).map(([name]) => name);
}

const rights = ['download', 'train', 'evaluation', 'retrieval', 'redistribution', 'derivative_release'];
const statuses = ['pending', 'allowed', 'prohibited'];
const enumValue = (value, options) => options.includes(value);
const notEmpty = value => typeof value === 'string' && value.trim().length > 0;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const day = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0,10) === value;
};
const datetime = value => typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) &&
  day(value.slice(0,10)) && !Number.isNaN(Date.parse(value));
const allowedNullable = (value, validate) => value === null || validate(value);
const arrays = value => Array.isArray(value) && value.length > 0 && value.every(notEmpty);

// This is a small, deterministic intake guard, not a general JSON Schema implementation.
export function manifestProblems(m, schema) {
  const errors = [];
  if (!object(m)) return ['manifest-object'];
  if (!object(schema) || !Array.isArray(schema.required) || !object(schema.properties)) return ['manifest-schema-shape'];
  for (const key of schema.required) if (!Object.hasOwn(m, key)) errors.push('missing:' + key);
  for (const key of Object.keys(m)) if (!Object.hasOwn(schema.properties, key)) errors.push('unknown-manifest-field');
  if (typeof m.id !== 'string' || !/^[a-z0-9][a-z0-9-]+$/.test(m.id)) errors.push('id');
  if (!['title','publisher','jurisdiction'].every(key => notEmpty(m[key]))) errors.push('source-metadata');
  try {
    const url = new URL(m.source_url);
    if (url.protocol !== 'https:' || url.username || url.password) errors.push('source-url');
  } catch { errors.push('source-url'); }
  if (!enumValue(m.license_status,['pending','verified','rejected']) ||
      !enumValue(m.data_class,['public-nonpersonal','synthetic','pending','prohibited']) ||
      !enumValue(m.status,['pending','approved','rejected','withdrawn'])) errors.push('manifest-status-enum');
  if (!object(m.rights) || Object.keys(m.rights).some(key => !rights.includes(key)) ||
    !rights.every(key => enumValue(m.rights?.[key], statuses))) errors.push('rights-enum');
  if (!arrays(m.languages) || !arrays(m.domains)) errors.push('language-domain');
  if (!allowedNullable(m.effective_from,day) || !allowedNullable(m.effective_to,day) ||
      (m.effective_from && m.effective_to && m.effective_from > m.effective_to)) errors.push('effective-date');
  if (!allowedNullable(m.retrieved_at,datetime)) errors.push('retrieved-at');
  if (!allowedNullable(m.sha256, value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value))) errors.push('sha256');
  for (const key of ['source_revision','review_role','review_reference']) if (!allowedNullable(m[key], notEmpty)) errors.push(key);
  if (Object.hasOwn(m,'notes') && typeof m.notes !== 'string') errors.push('notes');
  if (m.status === 'approved' && (m.license_status !== 'verified' ||
      !['public-nonpersonal','synthetic'].includes(m.data_class) ||
      !notEmpty(m.source_revision) || !datetime(m.retrieved_at) ||
      typeof m.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(m.sha256) ||
      !notEmpty(m.review_role) || !notEmpty(m.review_reference))) errors.push('approval-evidence');
  return [...new Set(errors)];
}

export function checkEntries(entries, schema) {
  const findings = [];
  const ids = new Set();
  for (const { path, buffer, mode } of entries) {
    const rules = [...pathProblems(path), ...contentProblems(buffer)];
    if (mode && mode !== '100644' && mode !== '100755') rules.push('unsupported-file-mode');
    if (/^datasets\/manifests\/.*\.json$/i.test(path) && rules.length === 0) {
      try {
        const m = JSON.parse(buffer.toString('utf8'));
        const manifestRules = manifestProblems(m, schema);
        rules.push(...manifestRules);
        if (object(m) && notEmpty(m.id)) {
          if (ids.has(m.id)) rules.push('duplicate-manifest-id');
          ids.add(m.id);
        }
      } catch { rules.push('invalid-manifest-json'); }
    }
    if (rules.length) findings.push({ path, rules: [...new Set(rules)] });
  }
  return findings;
}

function git(...args) {
  return execFileSync('git', args, { cwd: root, maxBuffer: 16 * 1024 * 1024, stdio: ['ignore','pipe','ignore'] });
}
function main(args) {
  if (args.some(x => x !== '--staged') || args.length > 1) throw Error('unsupported argument');
  const staged = args.includes('--staged');
  const entries = git('ls-files','--stage','-z').toString('utf8').split('\0').filter(Boolean).map(line => {
    const split = line.indexOf('\t');
    const [mode, sha, stage] = line.slice(0,split).split(' ');
    const path = line.slice(split+1);
    if (stage !== '0') throw Error('unresolved index entries');
    if (mode !== '100644' && mode !== '100755') return {path, mode, buffer:Buffer.alloc(0)};
    if (staged) return {path, mode, buffer:git('cat-file','blob',sha)};
    const absolute = resolve(root,path), info = lstatSync(absolute);
    if (!info.isFile() || info.isSymbolicLink() || info.size > maxBytes) return {path, mode:'unsupported', buffer:Buffer.alloc(0)};
    return {path, mode, buffer:readFileSync(absolute)};
  });
  const schemaEntry = entries.find(x => x.path === 'datasets/manifest.schema.json');
  if (!schemaEntry) throw Error('manifest schema missing');
  let schema;
  try { schema = JSON.parse(schemaEntry.buffer.toString('utf8')); }
  catch { throw Error('manifest schema invalid'); }
  const findings = checkEntries(entries,schema);
  for (const finding of findings) console.error(JSON.stringify(finding));
  console.log('Contributor guard: ' + entries.length + ' tracked files checked; ' + findings.length + ' file(s) flagged.');
  return findings.length ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch { console.error('Contributor guard could not complete. Check Git state, tracked paths, schema and Node version.'); process.exitCode = 1; }
}
