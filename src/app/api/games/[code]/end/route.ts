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

    const updated = await prisma.game.update({
        where: { id: game.id },
        data: {
            status: GameStatus.ENDED,
            endedAt: new Date()
        }
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
