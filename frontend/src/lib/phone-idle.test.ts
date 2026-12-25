import { describe, expect, it } from 'vitest';
import { PHONE_IDLE_TIMEOUT_MS, phoneIdleRemainingMs } from './phone-idle';

describe('phone idle listening timeout', () => {
  it('allows two minutes from the last voice input', () => {
    expect(phoneIdleRemainingMs(1_000, 1_000)).toBe(PHONE_IDLE_TIMEOUT_MS);
  });

  it('counts down from the last voice input', () => {
    expect(phoneIdleRemainingMs(1_000, 31_000)).toBe(90_000);
  });

  it('returns zero once the inactivity window has elapsed', () => {
    expect(phoneIdleRemainingMs(1_000, 121_000)).toBe(0);
  });

  it('does not extend the timeout for an empty recognizer result', () => {
    const lastVoiceAt = 1_000;
    expect(phoneIdleRemainingMs(lastVoiceAt, 91_000)).toBe(30_000);
    expect(phoneIdleRemainingMs(lastVoiceAt, 121_000)).toBe(0);
  });
});
