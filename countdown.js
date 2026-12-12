// Midnight at the start of 20 March 2027 in Africa/Cairo.
// IANA tzdb: Cairo is UTC+02:00 on this date (before April DST).
export const WEDDING_TIME_ZONE = 'Africa/Cairo';
export const WEDDING_TARGET = Date.parse('2027-03-20T00:00:00+02:00');

export function getCountdown(now = Date.now()) {
  const totalSeconds = Math.max(0, Math.ceil((WEDDING_TARGET - now) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor(totalSeconds / 3600) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
    finished: now >= WEDDING_TARGET,
  };
}
