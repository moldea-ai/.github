import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstat, readFile, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';

// both READMEs use the same reviewed copy of the sharing image
const SOURCE = 'moldea-ai/moldea-assets@fa02de616fba4337e48cb6be59c1e6a46ba40228:open-graph/ogimage.png';
const SIZE = 44655;
const SHA256 = 'a38d29d95540a5fd10739f62d068d95490a34321567aff9496f7540d2ea309e0';
const cover = resolve(import.meta.dirname, '../../assets/cover.png');

assert.equal(await realpath(cover), cover, 'Expected a local assets/cover.png');
const info = await lstat(cover);
assert.ok(info.isFile(), 'Expected an ordinary file at assets/cover.png');
assert.equal(info.size, SIZE, `Unexpected cover size for ${SOURCE}`);
const digest = createHash('sha256').update(await readFile(cover)).digest('hex');
assert.equal(digest, SHA256, `assets/cover.png differs from ${SOURCE}`);
