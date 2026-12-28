import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  clampScrollProgress,
  computeContainFit,
  getAnimationDurationSeconds,
  sanitizeFilename,
} from '../utils/stageLogic';

test('clampScrollProgress constrains progress between 0 and 1 safely', () => {
  assert.equal(clampScrollProgress(0, 3000, 900), 0);
  assert.equal(clampScrollProgress(1050, 3000, 900), 0.5);
  assert.equal(clampScrollProgress(4000, 3000, 900), 1);
  assert.equal(clampScrollProgress(-100, 3000, 900), 0);
  assert.equal(clampScrollProgress(200, 800, 900), 0);
});

test('getAnimationDurationSeconds scales inversely with speed multiplier', () => {
  assert.equal(getAnimationDurationSeconds(0.6, 1), 0.6);
  assert.equal(getAnimationDurationSeconds(0.6, 2), 0.3);
  assert.equal(getAnimationDurationSeconds(0.6, 0.5), 1.2);
  assert.equal(getAnimationDurationSeconds(0.6, 0), 2.4); // clamped to 0.25x
});

test('computeContainFit preserves aspect ratio and centers inside target box', () => {
  const wide = computeContainFit(400, 200, 200, 200);
  assert.deepEqual(wide, { width: 200, height: 100, x: 0, y: 50 });

  const tall = computeContainFit(200, 400, 200, 200);
  assert.deepEqual(tall, { width: 100, height: 200, x: 50, y: 0 });
});

test('sanitizeFilename produces clean slugified download names', () => {
  assert.equal(sanitizeFilename('Sonic Soundbreak — Obsidian!'), 'sonic-soundbreak-obsidian');
  assert.equal(sanitizeFilename('   '), 'sonic-soundbreak-card');
});
