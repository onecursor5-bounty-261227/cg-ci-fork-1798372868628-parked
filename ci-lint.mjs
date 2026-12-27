import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const manifest = JSON.parse(await readFile(new URL('package.json', import.meta.url), 'utf8'));
assert.equal(manifest.private, true);
console.log('OWNED-CI-LINT-CONTROL-1798367434368');
