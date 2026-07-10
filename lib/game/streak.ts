function toDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Given when the user was last active and now, returns the updated streak.
 * Same calendar day -> unchanged. Exactly one day later -> +1. Any bigger
 * gap -> resets to 1 (today's activity starts a new streak).
 */
export function nextStreak(lastActiveAt: Date | null, currentStreak: number, now = new Date()): number {
  if (!lastActiveAt) return 1;

  const lastKey = toDayKey(lastActiveAt);
  const nowKey = toDayKey(now);
  if (lastKey === nowKey) return currentStreak || 1;

  const oneDayMs = 24 * 60 * 60 * 1000;
  const diffDays = Math.round(
    (new Date(nowKey).getTime() - new Date(lastKey).getTime()) / oneDayMs
  );

  return diffDays === 1 ? currentStreak + 1 : 1;
}
