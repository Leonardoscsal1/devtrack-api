import { z } from 'zod';

const levelSchema = z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']);

export const createUserSkillSchema = z.object({
    skillId: z
        .number()
        .int('O ID deve ser inteiro.')
        .positive('O ID deve ser positivo.')
        .max(2147483647, 'ID inválido.'),

    level: levelSchema.default('BEGINNER')
});

export const updateUserSkillSchema = z.object({
    level: levelSchema
});
