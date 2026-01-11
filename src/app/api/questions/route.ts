import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { CreateQuestionSchema } from '@/lib/validations/question';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;

    const where: any = { isActive: true };
    if (category) where.category = category;
    if (difficulty) where.difficulty = difficulty;

    const questions = await prisma.question.findMany({
      where,
      take: limit,
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(questions);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const body = CreateQuestionSchema.parse(json);

    const question = await prisma.question.create({
      data: {
        text: body.text,
        type: body.type,
        difficulty: body.difficulty,
        category: body.category,
        options: body.options,
        correctOption: body.correctOption,
        explanation: body.explanation,
        bibleReference: body.bibleReference,
        points: body.points,
        isActive: body.isActive
      }
    });

    return NextResponse.json(question, { status: 201 });
  } catch (error: any) {
      if (error.name === 'ZodError') {
        return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
