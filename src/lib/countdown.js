import { useState, useEffect } from 'react';

/**
 * Single Authoritative Target Timestamp for Tanishq & Shivangee's Wedding:
 * Monday, 15 February 2027 at 09:00:00 Indian Standard Time (Asia/Kolkata, UTC+05:30)
 */
export const WEDDING_TARGET_ISO = '2027-02-15T09:00:00+05:30';
export const WEDDING_TARGET_TIMESTAMP = new Date(WEDDING_TARGET_ISO).getTime();

const SECOND_MS = 1000;
const MINUTE_MS = SECOND_MS * 60;
const HOUR_MS = MINUTE_MS * 60;
const DAY_MS = HOUR_MS * 24;

/**
 * Pure calculation function deriving days, hours, minutes, seconds from remaining ms.
 * Guarantees:
 * - Hours: 0–23
 * - Minutes: 0–59
 * - Seconds: 0–59
 * - Zero negative numbers
 * - Browser timezone agnostic
 *
 * @param {number} [now=Date.now()]
 * @param {number} [targetMs=WEDDING_TARGET_TIMESTAMP]
 * @returns {{days: number, hours: number, minutes: number, seconds: number, isCompleted: boolean, totalMilliseconds: number}}
 */
export function calculateRemainingTime(
  now = Date.now(),
  targetMs = WEDDING_TARGET_TIMESTAMP
) {
  const distance = targetMs - now;

  if (distance <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isCompleted: true,
      totalMilliseconds: 0
    };
  }

  const days = Math.floor(distance / DAY_MS);
  const hours = Math.floor((distance % DAY_MS) / HOUR_MS);
  const minutes = Math.floor((distance % HOUR_MS) / MINUTE_MS);
  const seconds = Math.floor((distance % MINUTE_MS) / SECOND_MS);

  return {
    days: Math.max(0, days),
    hours: Math.max(0, Math.min(23, hours)),
    minutes: Math.max(0, Math.min(59, minutes)),
    seconds: Math.max(0, Math.min(59, seconds)),
    isCompleted: false,
    totalMilliseconds: distance
  };
}

// -----------------------------------------------------------------------------
// SINGLETON TIME ENGINE: Synchronizes all countdown components to the same tick
// -----------------------------------------------------------------------------

class CountdownStore {
  constructor() {
    this.listeners = new Set();
    this.timerId = null;
    this.currentTime = calculateRemainingTime();
  }

  getTime() {
    return this.currentTime;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    // Send immediate snapshot on subscribe
    listener(this.currentTime);

    if (this.listeners.size === 1) {
      this.startTimer();
      if (typeof window !== 'undefined') {
        window.addEventListener('visibilitychange', this.handleVisibilityChange);
        window.addEventListener('focus', this.handleVisibilityChange);
      }
    }

    return () => {
      this.listeners.delete(listener);
      if (this.listeners.size === 0) {
        this.stopTimer();
        if (typeof window !== 'undefined') {
          window.removeEventListener('visibilitychange', this.handleVisibilityChange);
          window.removeEventListener('focus', this.handleVisibilityChange);
        }
      }
    };
  }

  handleVisibilityChange = () => {
    // Immediate resync when tab is focused or mobile browser resumes
    this.tick();
  };

  tick = () => {
    this.currentTime = calculateRemainingTime();
    for (const listener of this.listeners) {
      listener(this.currentTime);
    }
  };

  startTimer() {
    this.tick();
    const scheduleNext = () => {
      // Align tick with system clock second boundary (reduces jitter/drift)
      const now = Date.now();
      const delay = 1000 - (now % 1000) + 10;
      this.timerId = setTimeout(() => {
        this.tick();
        scheduleNext();
      }, delay);
    };
    scheduleNext();
  }

  stopTimer() {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const countdownStore = new CountdownStore();

/**
 * Universal React Hook consumed by both Classic View and Story Mode.
 * Guarantees zero discrepancy, zero drift, and instant synchronization.
 */
export function useWeddingCountdown() {
  const [timeLeft, setTimeLeft] = useState(() => countdownStore.getTime());

  useEffect(() => {
    const unsubscribe = countdownStore.subscribe((newTime) => {
      setTimeLeft(newTime);
    });
    return unsubscribe;
  }, []);

  return timeLeft;
}

