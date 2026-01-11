import { z } from "zod";
import { Difficulty, QuestionType } from "@prisma/client";

export const CreateQuestionSchema = z.object({
  text: z.string().min(10, "La pregunta debe tener al menos 10 caracteres"),
  type: z.nativeEnum(QuestionType),
  difficulty: z.nativeEnum(Difficulty),
  category: z.string().min(2, "La categoría es obligatoria"),
  options: z.any().refine(val => {
    // Basic validation for options json structure based on type could go here
    // For now allow any JSON, but could be stricter: array of strings? objects?
    if (typeof val === 'object') return true;
    return false;
  }),
  correctOption: z.string().min(1, "Debe especificar la respuesta correcta"),
  explanation: z.string().optional(),
  bibleReference: z.string().optional(),
  points: z.number().int().min(10).default(100),
  isActive: z.boolean().default(true)
});
