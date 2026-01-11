import { Server, Socket } from "socket.io";
import { createServer } from "http";
import dotenv from "dotenv";
import { GameManager } from "./lib/game-manager";
import { ScoreCalculator } from "./lib/score-calculator";
import { prisma } from "./lib/prisma";
import { ClientToServerEvents, InterServerEvents, ServerToClientEvents, SocketData } from "./types";
import { AchievementType, Difficulty, GameStatus } from "@prisma/client";

dotenv.config();

const port = parseInt(process.env.PORT || "3003");
const httpServer = createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200);
    res.end('OK');
    return;
  }
  res.writeHead(404);
  res.end();
});

const io = new Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const gameManager = new GameManager();
const scoreCalculator = new ScoreCalculator();

io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // T2-019: join:game
  socket.on("join:game", async (data, callback) => {
    try {
      if (!data.code || !data.name) throw new Error("Missing required fields");

      const { player, game } = await gameManager.joinGame({
        code: data.code,
        name: data.name,
        avatar: data.avatar || ""
      });

      // Store info in socket
      socket.data.playerId = player.id;
      socket.data.gameId = game.id;

      // Join room
      socket.join(game.id);

      // Broadcast to room (except sender if we use broadcast, but io.to includes sender?
      // socket.to(room) excludes sender. We want everyone to know.)
      io.to(game.id).emit("player:joined", {
        id: player.id,
        name: player.name,
        avatar: player.avatar
      });

      // Callback success
      if (callback) callback({ success: true, playerId: player.id, game });

    } catch (error: any) {
      if (callback) callback({ success: false, error: error.message });
      else socket.emit("error", { message: error.message });
    }
  });

  // T2-020: leave:game
  socket.on("leave:game", async ({ playerId, gameId }) => {
    try {
        await gameManager.leaveGame(playerId);
        io.to(gameId).emit("player:left", { id: playerId });
        socket.leave(gameId);
    } catch (e: any) {
        console.error(e);
    }
  });

  // T2-021: game:start
  socket.on("game:start", async ({ gameId }) => {
      try {
          // Verify if socket is admin/organizer? For MVP, we presume logic checks happen or open.
          // In production, we'd check auth.
          await gameManager.startGame(gameId);
          io.to(gameId).emit("game:started", { gameId });
      } catch (e: any) {
          socket.emit("error", { message: e.message });
      }
  });

  // T2-023: game:pause
  socket.on("game:pause", async ({ gameId }) => {
      try {
          await gameManager.pauseGame(gameId);
          io.to(gameId).emit("game:paused", { gameId });
      } catch (e: any) {
          socket.emit("error", { message: e.message });
      }
  });

  // T2-024: game:end
  socket.on("game:end", async ({ gameId }) => {
      try {
          await gameManager.endGame(gameId);
          io.to(gameId).emit("game:ended", { gameId });
      } catch (e: any) {
          socket.emit("error", { message: e.message });
      }
  });

  // T2-022: answer:submit
  socket.on("answer:submit", async (data) => {
    try {
        const { playerId, questionId, selectedOption, timeTaken } = data;

        // 1. Get question
        const question = await prisma.question.findUnique({ where: { id: questionId } });
        if (!question) throw new Error("Question not found");

        const isCorrect = question.correctOption === selectedOption;

        // 2. Get player current stats
        const player = await prisma.player.findUnique({ where: { id: playerId } });
        if (!player) throw new Error("Player not found");

        // 3. Calculate score
        // We need timeLimit. For now assume it's in the question config or game config map.
        // PRD: "Tiempo por pregunta: Configurable por nivel de dificultad".
        // We'd need to fetch Game to see the config.
        const game = await prisma.game.findUnique({ where: { id: player.gameId } });
        const timeLimit = (game?.timePerQuestion as any)?.[question.difficulty] || 30; // Default 30s

        const { total, breakdown } = scoreCalculator.calculateTotalScore(
            question.difficulty as Difficulty,
            timeTaken,
            timeLimit,
            player.streak // Use current streak
        );

        const pointsEarned = isCorrect ? total : 0;
        const newStreak = isCorrect ? player.streak + 1 : 0;

        // 4. Check achievements
        const achievements = await scoreCalculator.checkAchievements(
            player,
            isCorrect,
            question.difficulty as Difficulty,
            timeTaken
        );

        // 5. Update Player & Save Answer
        await prisma.$transaction([
            prisma.playerAnswer.create({
                data: {
                    playerId,
                    questionId,
                    selectedOption,
                    isCorrect,
                    timeTaken,
                    pointsEarned
                }
            }),
            prisma.player.update({
                where: { id: playerId },
                data: {
                    score: { increment: pointsEarned },
                    streak: newStreak,
                    maxStreak: Math.max(player.maxStreak, newStreak),
                    correctAnswers: { increment: isCorrect ? 1 : 0 },
                    totalAnswers: { increment: 1 },
                    timeSpent: { increment: timeTaken },
                    lastActive: new Date(),
                    achievements: {
                        create: achievements.map(type => ({ type }))
                    }
                }
            })
        ]);

        // 6. Emit feedback to player
        socket.emit("answer:feedback", {
            correct: isCorrect,
            score: player.score + pointsEarned,
            pointsEarned,
            correctAnswer: isCorrect ? undefined : question.correctOption,
            explanation: question.explanation || undefined
        });

        // 7. Broadcast to organizer
        io.to(player.gameId).emit("answer:received", {
            playerId,
            correct: isCorrect
        });

        // Emit updated game data/leaderboard?
        // Usually "game:updated" or client pulls.
        // Let's emit a lightweight update
        io.to(player.gameId).emit("game:updated", {
            type: 'score_update',
            playerId,
            score: player.score + pointsEarned
        });

    } catch (e: any) {
        console.error("Error in answer:submit", e);
        socket.emit("error", { message: e.message });
    }
  });

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
    if (socket.data.playerId && socket.data.gameId) {
        // Option: Mark as disconnected or leave?
        // Using leaveGame logic
        gameManager.leaveGame(socket.data.playerId).catch(console.error);
        io.to(socket.data.gameId).emit("player:left", { id: socket.data.playerId });
    }
  });
});

console.log(`Starting socket service on port ${port}...`);
httpServer.listen(port, () => {
  console.log(`Socket service running on port ${port}`);
});
