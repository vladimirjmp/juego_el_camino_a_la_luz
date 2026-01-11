import { prisma } from './prisma';
import { GameStatus, PlayerStatus } from '@prisma/client';
import { QuestionSelector } from './question-selector';

export class GameManager {
  private questionSelector: QuestionSelector;

  constructor() {
    this.questionSelector = new QuestionSelector();
  }

  async createGame(data: any) {
    return await prisma.game.create({
      data
    });
  }

  async getGame(code: string) {
    return await prisma.game.findUnique({
      where: { code },
      include: {
        players: true,
        questions: {
            include: {
                question: true
            }
        }
      }
    });
  }

  async getGameById(id: string) {
     return await prisma.game.findUnique({
      where: { id },
      include: {
        players: true,
      }
    });
  }

  async updateGameStatus(id: string, status: GameStatus) {
    const data: any = { status };
    if (status === GameStatus.IN_PROGRESS) {
        data.startedAt = new Date();
    } else if (status === GameStatus.ENDED) {
        data.endedAt = new Date();
    }

    return await prisma.game.update({
      where: { id },
      data
    });
  }

  async joinGame(data: { code: string; name: string; avatar: string }) {
    const game = await prisma.game.findUnique({
        where: { code: data.code }
    });

    if (!game) {
        throw new Error('Game not found');
    }

    if (game.status !== GameStatus.WAITING) {
        throw new Error('Game is not in WAITING state');
    }

    // Check if name taken
    const existingPlayer = await prisma.player.findFirst({
        where: { gameId: game.id, name: data.name }
    });

    if (existingPlayer) {
        throw new Error('Name already taken in this game');
    }

    const player = await prisma.player.create({
        data: {
            gameId: game.id,
            name: data.name,
            avatar: data.avatar,
            status: PlayerStatus.WAITING
        }
    });

    return { player, game };
  }

  async leaveGame(playerId: string) {
    return await prisma.player.update({
        where: { id: playerId },
        data: { status: PlayerStatus.DISCONNECTED }
    });
  }

  async startGame(gameId: string) {
    const game = await this.getGameById(gameId);
    if (!game) throw new Error('Game not found');

    if (game.players.length < 1) { // Minimo 1 for testing, 2 normally
         // Allowing 1 for dev testing, logical constraint is usually 2
    }

    // Select questions
    // We assume game config has easy/medium/hard percents.
    // Cast to specific type for QuestionSelector
    const distribution = this.questionSelector.calculateQuestionDistribution(game.totalQuestions, {
        easy: game.easyPercent,
        medium: game.mediumPercent,
        hard: game.hardPercent
    });

    await this.questionSelector.selectQuestionsForGame(game.id, distribution, game.categories);

    return await this.updateGameStatus(game.id, GameStatus.IN_PROGRESS);
  }

  async pauseGame(gameId: string) {
    return await this.updateGameStatus(gameId, GameStatus.PAUSED);
  }

  async endGame(gameId: string) {
    // Here we might calculate rankings or do final cleanup
    return await this.updateGameStatus(gameId, GameStatus.ENDED);
  }
}
