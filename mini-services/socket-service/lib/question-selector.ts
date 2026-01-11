import { prisma } from './prisma';
import { Difficulty, QuestionType } from '@prisma/client';

export class QuestionSelector {
  /**
   * Calculates the exact number of questions for each difficulty based on percentages
   */
  calculateQuestionDistribution(totalQuestions: number, config: { easy: number; medium: number; hard: number }) {
    const easyCount = Math.round(totalQuestions * (config.easy / 100));
    const mediumCount = Math.round(totalQuestions * (config.medium / 100));
    // Hard count is the remainder to ensure total is exact
    const hardCount = totalQuestions - easyCount - mediumCount;

    return {
      [Difficulty.EASY]: easyCount,
      [Difficulty.MEDIUM]: mediumCount,
      [Difficulty.HARD]: hardCount
    };
  }

  /**
   * Selects questions for a game based on configuration
   * Only selects IDs to be stored in GameQuestion
   */
  async selectQuestionsForGame(
    gameId: string,
    distribution: Record<Difficulty, number>,
    categories: string[]
  ) {
    const questionsToCreate: { gameId: string; questionId: string; order: number; difficulty: Difficulty }[] = [];
    let currentOrder = 0;

    for (const [diff, count] of Object.entries(distribution)) {
      if (count <= 0) continue;
      const difficulty = diff as Difficulty;

      // Get random questions for this difficulty and categories
      // Raw query is often better for "ORDER BY RANDOM()" but with Prisma we fetch and shuffle or use raw
      // For MVP, if we don't have too many questions, fetch mapped by id then shuffle
      // Optimization: create database view or use raw query for random sample

      const questions = await prisma.question.findMany({
        where: {
          difficulty: difficulty,
          isActive: true,
          category: { in: categories }
        },
        select: { id: true }
      });

      // Shuffle array
      const shuffled = questions.sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, count);

      if (selected.length < count) {
        console.warn(`Not enough questions for difficulty ${difficulty}. Requested ${count}, found ${selected.length}`);
      }

      for (const q of selected) {
        questionsToCreate.push({
          gameId,
          questionId: q.id,
          order: currentOrder++,
          difficulty
        });
      }
    }

    // Check if we need to insert them now or just return
    // T2-013 implies "assignQuestionsToPlayer" but actually standard game design
    // often assigns specific questions to the GAME first, then players might iterate them.
    // The PRD says "Asigna preguntas a cada jugador (pueden variar entre jugadores)".
    // If questions vary per player, we should not link them strictly to GameQuestion
    // unless GameQuestion is just the pool.

    // Re-reading PRD 5.2.3: "Selecciona preguntas aleatorias del banco disponible -> Asigna preguntas a cada jugador (pueden variar entre jugadores)"
    // And 8.1 Schema: GameQuestion links Game and Question.
    // Schema doesn't have PlayerQuestion, only PlayerAnswer. Only Player has 'currentQuestion' index.
    // If questions vary per player, we might need to store the list of questions FOR EACH player?
    // OR, the 'GameQuestion' is the pool for the game, and all players see the same questions?
    // PRD 5.2.3 says "pueden variar entre jugadores".
    // 6.2.3 Schema: just "GameQuestion". "PlayerAnswer" links player to question.

    // INTERPRETATION:
    // To support "vary between players" AND use the schema provided (GameQuestion),
    // maybe GameQuestion stores a LARGE pool (superset) and we pick from there for players?
    // OR we change the schema to link questions to players.
    // PRD Schema 8.1 says: GameQuestion (N:N).
    // Let's assume for simplicity (and MVP) all players allow to have same pool of questions
    // or we are creating a pool in GameQuestion and assigning them.

    // BUT T2-013 says "Implement assignQuestionsToPlayer".
    // "Asignar preguntas únicas ... Crear registros en game_questions ?? "

    // If I look at strict PRD schema, there is no table `PlayerQuestions`.
    // It seems `GameQuestion` defines the questions FOR THE GAME.
    // If players have different questions, then `GameQuestion` might contain ALL questions selected for this session,
    // and we dynamically pick for players?
    // Let's stick to: "Select questions for Game" fills `GameQuestion`.
    // "Assign questions to player" might just mean defining the order or subset.

    // Let's implement creating the GameQuestion records.

    if (questionsToCreate.length > 0) {
        await prisma.gameQuestion.createMany({
            data: questionsToCreate
        });
    }

    return questionsToCreate;
  }

  /**
   * Retrieves GameQuestions for a specific game and shuffles them for a player
   * This provides the "Assign questions to player" functionality (random order per player)
   */
  async assignQuestionsToPlayer(gameId: string) {
    const gameQuestions = await prisma.gameQuestion.findMany({
        where: { gameId },
        include: { question: true },
        orderBy: { order: 'asc' } // Default order
    });

    // Shuffle for the player
    // Note: We are not storing this specific order in DB per player as per current schema,
    // we serve it dynamically.
    const shuffled = gameQuestions.sort(() => 0.5 - Math.random());
    return shuffled;
  }
}
