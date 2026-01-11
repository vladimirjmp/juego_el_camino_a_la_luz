import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const questions = await prisma.question.findMany({
        where: { isActive: true }
    });

    // Return as JSON file download? Or just JSON data?
    // Usually JSON data for API.
    return NextResponse.json(questions);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
