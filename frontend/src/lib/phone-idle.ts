export const PHONE_IDLE_TIMEOUT_MS = 2 * 60 * 1000;

/** Time left before phone listening must stop for lack of spoken input. */
export function phoneIdleRemainingMs(lastVoiceAt: number, now = Date.now()): number {
  if (!Number.isFinite(lastVoiceAt) || lastVoiceAt <= 0) return PHONE_IDLE_TIMEOUT_MS;
  return Math.max(0, PHONE_IDLE_TIMEOUT_MS - Math.max(0, now - lastVoiceAt));
}
