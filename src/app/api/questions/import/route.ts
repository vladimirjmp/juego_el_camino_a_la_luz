import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { CreateQuestionSchema } from '@/lib/validations/question';
import { z } from 'zod';

export async function POST(req: Request) {
  try {
    const json = await req.json();

    if (!Array.isArray(json)) {
        return NextResponse.json({ error: "Expected an array of questions" }, { status: 400 });
    }

    // Validate all
    const questions = z.array(CreateQuestionSchema).parse(json);

    // Batch create
    // prisma.createMany is supported in postgres
    const created = await prisma.question.createMany({
        data: questions
    });

    return NextResponse.json({ count: created.count }, { status: 201 });
  } catch (error: any) {
      if (error.name === 'ZodError') {
        return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
