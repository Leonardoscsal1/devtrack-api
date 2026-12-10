import { z } from 'zod';

export const createSkillSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'O nome deve possuir pelo menos 2 caracteres.')
        .max(100, 'O nome deve possuir no máximo 100 caracteres.'),

    description: z
        .string()
        .trim()
        .max(500, 'A descrição deve possuir no máximo 500 caracteres.')
        .optional()
});
