import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WEDDING_TARGET_ISO,
  WEDDING_TARGET_TIMESTAMP,
  calculateRemainingTime
} from '../src/lib/countdown.js';

test('wedding countdown target is strictly 15 February 2027 09:00:00 IST', () => {
  assert.equal(WEDDING_TARGET_ISO, '2027-02-15T09:00:00+05:30');
  
  const targetDate = new Date(WEDDING_TARGET_ISO);
  assert.equal(targetDate.toISOString(), '2027-02-15T03:30:00.000Z');
  assert.equal(WEDDING_TARGET_TIMESTAMP, targetDate.getTime());
});

test('calculateRemainingTime returns normalized values within expected bounds', () => {
  // Test reference timestamp: 2026-11-08 00:00:00 IST (UTC: 2026-11-07 18:30:00Z)
  const refTime = new Date('2026-11-08T00:00:00+05:30').getTime();
  const time = calculateRemainingTime(refTime, WEDDING_TARGET_TIMESTAMP);

  assert.ok(time.days > 0, 'Days remaining must be positive');
  assert.ok(time.hours >= 0 && time.hours <= 23, `Hours (${time.hours}) must be between 0 and 23`);
  assert.ok(time.minutes >= 0 && time.minutes <= 59, `Minutes (${time.minutes}) must be between 0 and 59`);
  assert.ok(time.seconds >= 0 && time.seconds <= 59, `Seconds (${time.seconds}) must be between 0 and 59`);
  assert.equal(time.isCompleted, false);
});

test('calculateRemainingTime clamps cleanly at zero post-wedding (never negative)', () => {
  const postWeddingTime = new Date('2027-02-16T12:00:00+05:30').getTime();
  const time = calculateRemainingTime(postWeddingTime, WEDDING_TARGET_TIMESTAMP);

  assert.equal(time.days, 0);
  assert.equal(time.hours, 0);
  assert.equal(time.minutes, 0);
  assert.equal(time.seconds, 0);
  assert.equal(time.isCompleted, true);
  assert.equal(time.totalMilliseconds, 0);
});

test('calculateRemainingTime derives exact math from remaining ms', () => {
  // Target minus exactly 10 days, 5 hours, 30 minutes, 15 seconds
  const offsetMs = (10 * 24 * 60 * 60 + 5 * 60 * 60 + 30 * 60 + 15) * 1000;
  const mockNow = WEDDING_TARGET_TIMESTAMP - offsetMs;
  const time = calculateRemainingTime(mockNow, WEDDING_TARGET_TIMESTAMP);

  assert.equal(time.days, 10);
  assert.equal(time.hours, 5);
  assert.equal(time.minutes, 30);
  assert.equal(time.seconds, 15);
  assert.equal(time.isCompleted, false);
});
