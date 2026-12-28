import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  CITY_ESCAPE_ROAD,
  clampLane,
  depthToScreenP,
  evaluateRunnerInteraction,
  getCameraShiftRoad,
  getRoadCurveOffset,
  getRunnerSpeedMultiplier,
  getScoreMultiplier,
  projectRoadPoint,
  screenPToDepth,
} from '../utils/cityEscapeMath';

test('clampLane constrains lanes to -1, 0, or 1', () => {
  assert.equal(clampLane(-3), -1);
  assert.equal(clampLane(-1), -1);
  assert.equal(clampLane(0), 0);
  assert.equal(clampLane(1), 1);
  assert.equal(clampLane(4), 1);
});

test('projectRoadPoint expands perspective width monotonically from horizon to player', () => {
  const far = projectRoadPoint(0, 0.1, CITY_ESCAPE_ROAD);
  const mid = projectRoadPoint(0, 0.5, CITY_ESCAPE_ROAD);
  const near = projectRoadPoint(0, 1.0, CITY_ESCAPE_ROAD);
  assert.ok(far.y < mid.y && mid.y < near.y);
  assert.ok(far.roadHalfW < mid.roadHalfW && mid.roadHalfW < near.roadHalfW);
  assert.ok(far.scale < mid.scale && mid.scale < near.scale);

  const left = projectRoadPoint(-1, 1.0, CITY_ESCAPE_ROAD);
  const right = projectRoadPoint(1, 1.0, CITY_ESCAPE_ROAD);
  assert.ok(left.x < near.x && near.x < right.x);
});

test('depthToScreenP and screenPToDepth invert cleanly and curve vanishes at player plane', () => {
  for (const p of [0.05, 0.25, 0.5, 0.75, 1.0]) {
    const d = screenPToDepth(p);
    assert.ok(Math.abs(depthToScreenP(d) - p) < 0.001);
  }
  assert.equal(depthToScreenP(1.0), 1.0);
  assert.equal(getRoadCurveOffset(1.0, 50), 0);
  assert.ok(getRoadCurveOffset(0.0, 50) === 50);

  const shifted = getCameraShiftRoad(CITY_ESCAPE_ROAD, 1, 30);
  assert.equal(shifted.horizonX, CITY_ESCAPE_ROAD.horizonX - 30);
});

test('evaluateRunnerInteraction handles jumping, rolling, ramps, crates, and rings', () => {
  assert.equal(evaluateRunnerInteraction(0, 0, false, 0, 0.98, 'ring'), 'collect');
  assert.equal(evaluateRunnerInteraction(-1, 0, false, 1, 0.98, 'ring'), 'none');

  assert.equal(evaluateRunnerInteraction(0, 0, false, 0, 0.98, 'ground'), 'hit');
  assert.equal(evaluateRunnerInteraction(0, 50, false, 0, 0.98, 'ground'), 'none');

  assert.equal(evaluateRunnerInteraction(1, 45, false, 1, 0.98, 'tall'), 'hit');
  assert.equal(evaluateRunnerInteraction(1, 78, false, 1, 0.98, 'tall'), 'none');

  assert.equal(evaluateRunnerInteraction(-1, 0, false, -1, 0.98, 'overhead'), 'hit');
  assert.equal(evaluateRunnerInteraction(-1, 0, true, -1, 0.98, 'overhead'), 'none');

  assert.equal(evaluateRunnerInteraction(0, 0, true, 0, 0.98, 'crate'), 'smash');
  assert.equal(evaluateRunnerInteraction(0, 0, false, 0, 0.98, 'crate'), 'hit');

  assert.equal(evaluateRunnerInteraction(0, 0, false, 0, 0.98, 'ramp'), 'ramp');
});

test('speed and score multipliers ramp safely with boost state', () => {
  assert.ok(getRunnerSpeedMultiplier(20, false) > getRunnerSpeedMultiplier(0, false));
  assert.ok(getRunnerSpeedMultiplier(10, true) > getRunnerSpeedMultiplier(10, false));
  assert.equal(getScoreMultiplier(false, 0), 1);
  assert.equal(getScoreMultiplier(true, 7), 4);
  assert.equal(getScoreMultiplier(true, 16), 6);
});
