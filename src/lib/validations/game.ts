import { z } from "zod";
import { Difficulty, GameStatus } from "@prisma/client";

export const CreateGameSchema = z.object({
  name: z.string().optional(),
  totalQuestions: z.number().min(5).max(50).default(10),
  easyPercent: z.number().min(0).max(100).default(25),
  mediumPercent: z.number().min(0).max(100).default(50),
  hardPercent: z.number().min(0).max(100).default(25),
  categories: z.array(z.string()).min(1, "Debe seleccionar al menos una categoría"),
  timePerQuestion: z.object({
    EASY: z.number().min(10).default(30),
    MEDIUM: z.number().min(10).default(30),
    HARD: z.number().min(10).default(45)
  }).optional()
}).refine(data => {
  return (data.easyPercent + data.mediumPercent + data.hardPercent) === 100;
}, {
  message: "La suma de los porcentajes de dificultad debe ser 100%",
  path: ["easyPercent"]
});

export const GameConfigSchema = CreateGameSchema;
