import { z } from "zod";

export const RegisterPlayerSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio").max(50, "El nombre no puede exceder 50 caracteres"),
  code: z.string().length(6, "El código debe tener 6 caracteres").toUpperCase(),
  avatar: z.string().optional()
});
