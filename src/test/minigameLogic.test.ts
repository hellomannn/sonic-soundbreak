import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  MINIGAME_CATALOG,
  aabbOverlap,
  circlesOverlap,
  computeComboMultiplier,
  createMatchDeck,
  createSolvableSlider,
  formatRecordValue,
  getAdjacentSliderMoves,
  getArcadeRank,
  getSprintBoostDelta,
  isBetterRecord,
  isSliderSolved,
  isSolvable3x3,
  parseArcadeRecords,
} from '../utils/minigameLogic';

test('catalog contains exactly 14 unique promo minigames', () => {
  assert.equal(MINIGAME_CATALOG.length, 14);
  const ids = new Set(MINIGAME_CATALOG.map((g) => g.id));
  assert.equal(ids.size, 14);
});

test('isBetterRecord compares both high-score and lower-is-better games', () => {
  assert.equal(isBetterRecord(120, undefined, false), true);
  assert.equal(isBetterRecord(150, 120, false), true);
  assert.equal(isBetterRecord(90, 120, false), false);

  assert.equal(isBetterRecord(210, undefined, true), true);
  assert.equal(isBetterRecord(185, 210, true), true);
  assert.equal(isBetterRecord(240, 210, true), false);
  assert.equal(isBetterRecord(0, 210, true), false);
});

test('formatRecordValue renders clean tabular labels', () => {
  const dash = MINIGAME_CATALOG.find((g) => g.id === 'ring-dash')!;
  const reflex = MINIGAME_CATALOG.find((g) => g.id === 'reflex-lock')!;
  const sprint = MINIGAME_CATALOG.find((g) => g.id === 'rival-sprint')!;
  assert.equal(formatRecordValue(undefined, dash), '—');
  assert.equal(formatRecordValue(450, dash), '450 pts');
  assert.equal(formatRecordValue(194.6, reflex), '195 ms');
  assert.equal(formatRecordValue(6.423, sprint), '6.42s');
});

test('aabbOverlap respects optional forgiveness inset', () => {
  assert.equal(aabbOverlap(0, 0, 20, 20, 18, 0, 20, 20, 0), true);
  assert.equal(aabbOverlap(0, 0, 20, 20, 18, 0, 20, 20, 4), false);
});

test('circlesOverlap accurately detects radial collisions', () => {
  assert.equal(circlesOverlap(0, 0, 10, 15, 0, 10), true);
  assert.equal(circlesOverlap(0, 0, 10, 25, 0, 10), false);
});

test('createMatchDeck generates 16 cards with 8 exact pairs', () => {
  const deck = createMatchDeck(() => 0.42);
  assert.equal(deck.length, 16);
  const counts = new Map<string, number>();
  for (const id of deck) counts.set(id, (counts.get(id) ?? 0) + 1);
  assert.equal(counts.size, 8);
  for (const count of counts.values()) assert.equal(count, 2);
});

test('getSprintBoostDelta awards perfect/good/miss tiers accurately', () => {
  assert.equal(getSprintBoostDelta(0.5).tier, 'perfect');
  assert.equal(getSprintBoostDelta(0.32).tier, 'good');
  assert.equal(getSprintBoostDelta(0.05).tier, 'miss');
});

test('computeComboMultiplier ramps at streak thresholds', () => {
  assert.equal(computeComboMultiplier(0), 1);
  assert.equal(computeComboMultiplier(4), 2);
  assert.equal(computeComboMultiplier(8), 3);
  assert.equal(computeComboMultiplier(15), 4);
});

test('parseArcadeRecords ignores invalid keys and malformed JSON', () => {
  assert.deepEqual(parseArcadeRecords('not-json'), {});
  const parsed = parseArcadeRecords(JSON.stringify({ 'ring-dash': 500, bogus: 99, 'reflex-lock': -5 }));
  assert.deepEqual(parsed, { 'ring-dash': 500 });
});

test('getArcadeRank progresses smoothly from Rookie to Legend', () => {
  assert.equal(getArcadeRank(0, 14).title, 'Rookie');
  assert.equal(getArcadeRank(1, 14).title, 'Sprinter');
  assert.equal(getArcadeRank(5, 14).title, 'Challenger');
  assert.equal(getArcadeRank(10, 14).title, 'Rival');
  assert.equal(getArcadeRank(14, 14).title, 'Legend');
  assert.equal(getArcadeRank(14, 14).nextTarget, null);
});

test('slider puzzle helpers enforce adjacency and solvability', () => {
  assert.deepEqual(getAdjacentSliderMoves(0).sort(), [1, 3]);
  assert.deepEqual(getAdjacentSliderMoves(4).sort(), [1, 3, 5, 7]);
  assert.equal(isSolvable3x3([1, 2, 3, 4, 5, 6, 7, 8, 0]), true);
  assert.equal(isSolvable3x3([1, 2, 3, 4, 5, 6, 8, 7, 0]), false);

  const board = createSolvableSlider(32, () => 0.37);
  assert.equal(board.length, 9);
  assert.equal(isSolvable3x3(board), true);
  assert.equal(isSliderSolved(board), false);
});
