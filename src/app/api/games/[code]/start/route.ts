import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { GameStatus } from '@prisma/client';

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params;
    const game = await prisma.game.findUnique({ where: { code } });

    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    if (game.status !== GameStatus.WAITING) {
        return NextResponse.json({ error: 'Game cannot be started. Status is not WAITING' }, { status: 400 });
    }

    // Connect to Socket Service to start game logic if needed?
    // For now, Next.js API might need to hit Socket Service via HTTP or RabbitMQ if we want strict decoupling,
    // OR we just update DB and Socket Service listens to DB changes?
    // Usually Socket Service creates the room.
    // If we call this API, we update DB. Socket Service should be notified.

    // Simplest approach: Update DB. Frontend also emits "game:start" to socket.
    // Ideally, this endpoint notifies socket service.

    // For MVP: We update here.
    // And we assume the Socket Service is responsible for the actual "RUNNING" state management.
    // However, the tracking phase 2 implemented the game logic.
    // The previous plan implies we should communicate with socket service.

    // Let's call the socket service via internal HTTP if possible or just update DB.
    // T2 implementations handle 'game:start' event from socket client.
    // So this HTTP endpoint might be redundant if the organizer uses socket directly?
    // But REST API is good for external control.

    // Update DB
    const updated = await prisma.game.update({
        where: { id: game.id },
        data: {
            status: GameStatus.IN_PROGRESS,
            startedAt: new Date()
        }
    });

    // Notify socket service?
    // We can use a shared Redis or just assume the client calls socket.emit('game:start')
    // AFTER this returns success or INSTEAD of this.
    // Given the architecture, the Organizer Frontend likely calls this API OR calls socket.
    // If it calls socket, socket handles logic.
    // If it calls this API, this API should trigger socket logic.

    // For now, let's just update DB to support REST clients.

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
