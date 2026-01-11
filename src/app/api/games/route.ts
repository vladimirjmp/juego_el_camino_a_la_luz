import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { CreateGameSchema } from '@/lib/validations/game';
import { customAlphabet } from 'nanoid';

// Custom generator for 6-char uppercase codes
const nanoid = customAlphabet('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 6);

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const body = CreateGameSchema.parse(json);

    const code = nanoid();

    const game = await prisma.game.create({
      data: {
        code,
        name: body.name || `Partida ${code}`,
        totalQuestions: body.totalQuestions,
        easyPercent: body.easyPercent,
        mediumPercent: body.mediumPercent,
        hardPercent: body.hardPercent,
        categories: body.categories,
        timePerQuestion: body.timePerQuestion || {
            EASY: 30,
            MEDIUM: 30,
            HARD: 45
        }
      }
    });

    return NextResponse.json(game, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
