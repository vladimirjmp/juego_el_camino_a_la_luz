import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { RegisterPlayerSchema } from '@/lib/validations/player';
import { GameStatus, PlayerStatus } from '@prisma/client';

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const body = RegisterPlayerSchema.parse(json);

    const game = await prisma.game.findUnique({
      where: { code: body.code }
    });

    if (!game) {
      return NextResponse.json({ error: 'Juego no encontrado' }, { status: 404 });
    }

    if (game.status !== GameStatus.WAITING) {
      return NextResponse.json({ error: 'El juego ya ha comenzado o ha terminado' }, { status: 400 });
    }

    // Check if name exists in game
    const existing = await prisma.player.findFirst({
        where: { gameId: game.id, name: body.name }
    });

    if (existing) {
        return NextResponse.json({ error: 'Este nombre ya está en uso en esta partida' }, { status: 400 });
    }

    const player = await prisma.player.create({
      data: {
        name: body.name,
        avatar: body.avatar || "", // Default avatar
        status: PlayerStatus.WAITING,
        gameId: game.id
      }
    });

    return NextResponse.json(player, { status: 201 });
  } catch (error: any) {
    if (error.name === 'ZodError') {
        return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
