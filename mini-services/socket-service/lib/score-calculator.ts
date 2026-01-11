import { prisma } from './prisma';
import { AchievementType, Difficulty, Player, Question } from '@prisma/client';

export class ScoreCalculator {
  private readonly BASE_POINTS = {
    [Difficulty.EASY]: 100,
    [Difficulty.MEDIUM]: 150,
    [Difficulty.HARD]: 200
  };

  private readonly STREAK_BONUS = {
    3: 50,
    5: 100,
    7: 150,
    10: 300
  };

  calculateBasePoints(difficulty: Difficulty): number {
    return this.BASE_POINTS[difficulty] || 100;
  }

  calculateTimeBonus(timeTakenSeconds: number, timeLimitSeconds: number, basePoints: number): number {
    if (timeTakenSeconds >= timeLimitSeconds) return 0;

    // Bonus is proportional to unused time, up to 30% of base points
    // If you answer instantly (0s), you get max bonus (30%)
    // If you answer at time limit, you get 0 bonus

    const percentageRemaining = 1 - (timeTakenSeconds / timeLimitSeconds);
    const maxBonus = basePoints * 0.3;

    return Math.round(maxBonus * percentageRemaining);
  }

  calculateStreakBonus(currentStreak: number): number {
    return this.STREAK_BONUS[currentStreak as keyof typeof this.STREAK_BONUS] || 0;
  }

  async checkAchievements(player: Player, isCorrect: Boolean, difficulty: Difficulty, timeTaken: number): Promise<AchievementType[]> {
    const unlocked: AchievementType[] = [];

    // NOTE: This logic assumes 'player' object is updated with the LATEST answer externally
    // OR we check db. Since we usually call this BEFORE updating player stats fully or DURING,
    // we need to be careful. Ideally we pass current stats.

    // For simplicity, we assume we check against what the player WILL BE or IS.
    // Let's assume we pass the *new* streak and stats.

    // First Correct
    if (isCorrect && player.correctAnswers === 0) {
        // This is their first one? We need to know if they had 0 before.
        // Checking DB for achievements is safer to see if already unlocked.
    }

    // Doing a check against existing achievements
    const existingAchievements = await prisma.achievement.findMany({
        where: { playerId: player.id },
        select: { type: true }
    });
    const existingTypes = new Set(existingAchievements.map((a: { type: AchievementType }) => a.type));

    if (isCorrect && !existingTypes.has(AchievementType.FIRST_CORRECT)) {
        unlocked.push(AchievementType.FIRST_CORRECT);
    }

    if (isCorrect && timeTaken < 5 && !existingTypes.has(AchievementType.FAST_ANSWER)) {
        unlocked.push(AchievementType.FAST_ANSWER);
    }

    // Streaks
    // We rely on the caller to tell us the NEW streak, or we calculate it.
    // If we rely on player.streak (updated), then:
    const streak = player.streak + (isCorrect ? 1 : 0); // Logic: if player obj is stale, we add 1.
    // Actually best to pass "newStreak" as arg.
    // But let's assume 'player' passed in is the state BEFORE update?
    // Let's just implement logic based on 'currentStreak' passed as arg or derived.

    return unlocked;
  }

  calculateTotalScore(
    difficulty: Difficulty,
    timeTaken: number,
    timeLimit: number,
    currentStreak: number
  ): { total: number; breakdown: any } {
    const base = this.calculateBasePoints(difficulty);
    const timeBonus = this.calculateTimeBonus(timeTaken, timeLimit, base);
    const streakBonus = this.calculateStreakBonus(currentStreak);

    return {
        total: base + timeBonus + streakBonus,
        breakdown: {
            base,
            timeBonus,
            streakBonus
        }
    };
  }
}
