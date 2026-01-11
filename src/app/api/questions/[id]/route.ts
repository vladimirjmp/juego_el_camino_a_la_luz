import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { CreateQuestionSchema } from '@/lib/validations/question';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const question = await prisma.question.findUnique({ where: { id } });

    if (!question) {
      return NextResponse.json({ error: 'Question not found' }, { status: 404 });
    }

    return NextResponse.json(question);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const json = await req.json();
    // Partial validation or full? Assuming full update for now or partial via Partial Schema
    // For simplicity, using CreateSchema but allowing partials manually or Zod partial
    const body = CreateQuestionSchema.partial().parse(json);

    const question = await prisma.question.update({
        where: { id },
        data: body
    });

    return NextResponse.json(question);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Soft delete or hard? Schema says isActive, so soft delete preference usually
    // But DELETE usually implies hard. Let's do hard delete for now, or check dependencies.
    // If used in games, might fail.

    // Check usage
    const usage = await prisma.playerAnswer.count({ where: { questionId: id } });
    if (usage > 0) {
        // Soft delete
        await prisma.question.update({ where: { id }, data: { isActive: false } });
        return NextResponse.json({ message: "Question deactivated (sotf delete) due to usage" });
    }

    await prisma.question.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
