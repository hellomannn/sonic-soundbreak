import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  clampProgress,
  clampVolume,
  computeScrollOpacity,
  computeScrollTranslateY,
  formatTime,
  getNextTrackIndex,
  getPrevTrackIndex,
} from '../utils/playlistLogic';

test('getNextTrackIndex advances and loops back to 0 at end of playlist', () => {
  assert.equal(getNextTrackIndex(0, 5), 1);
  assert.equal(getNextTrackIndex(3, 5), 4);
  assert.equal(getNextTrackIndex(4, 5), 0);
  assert.equal(getNextTrackIndex(0, 0), 0);
});

test('getPrevTrackIndex rewinds and wraps to final track from index 0', () => {
  assert.equal(getPrevTrackIndex(3, 5), 2);
  assert.equal(getPrevTrackIndex(0, 5), 4);
  assert.equal(getPrevTrackIndex(-1, 5), 3);
  assert.equal(getPrevTrackIndex(0, 0), 0);
});

test('formatTime handles normal, zero, negative, and invalid values', () => {
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(65.9), '1:05');
  assert.equal(formatTime(240), '4:00');
  assert.equal(formatTime(-5), '0:00');
  assert.equal(formatTime(Number.NaN), '0:00');
});

test('clampVolume and clampProgress constrain values within 0..1', () => {
  assert.equal(clampVolume(1.5), 1);
  assert.equal(clampVolume(-0.2), 0);
  assert.equal(clampVolume(0.45), 0.45);
  assert.equal(clampVolume(Number.NaN), 0.75);

  assert.equal(clampProgress(30, 120), 0.25);
  assert.equal(clampProgress(150, 120), 1);
  assert.equal(clampProgress(-5, 120), 0);
  assert.equal(clampProgress(10, 0), 0);
});

test('computeScrollOpacity fades in from bottom, holds at 1 in center, and fades out at top', () => {
  const vh = 900;
  // Far below viewport
  assert.ok(computeScrollOpacity(1100, vh) <= 0.12);
  // Entering lower edge
  const entering = computeScrollOpacity(820, vh);
  assert.ok(entering > 0.12 && entering < 1);
  // Inside middle band
  assert.equal(computeScrollOpacity(450, vh), 1);
  // Exiting upper edge
  const exiting = computeScrollOpacity(80, vh);
  assert.ok(exiting > 0.12 && exiting < 1);
  // Far above viewport
  assert.ok(computeScrollOpacity(-180, vh) <= 0.12);
});

test('computeScrollTranslateY produces symmetric clamped parallax offset', () => {
  assert.equal(computeScrollTranslateY(450, 900), 0);
  assert.ok(computeScrollTranslateY(900, 900) > 0);
  assert.ok(computeScrollTranslateY(0, 900) < 0);
  assert.equal(computeScrollTranslateY(5000, 900), 28);
  assert.equal(computeScrollTranslateY(-5000, 900), -28);
});
