export interface LevelState {
  level: number;
  xp: number;
  xpToNext: number;
}

/**
 * Applies an XP delta to a skill or profile level, rolling over into the next
 * level (possibly multiple times) when xp meets or exceeds xpToNext.
 * xpToNext grows 25% each level, rounded to the nearest 10.
 */
export function applyXp(state: LevelState, delta: number): LevelState & { leveledUp: boolean } {
  let { level, xp, xpToNext } = state;
  xp += Math.max(0, delta);
  let leveledUp = false;

  while (xp >= xpToNext) {
    xp -= xpToNext;
    level += 1;
    xpToNext = Math.round((xpToNext * 1.25) / 10) * 10;
    leveledUp = true;
  }

  return { level, xp, xpToNext, leveledUp };
}
