import { z } from 'zod';

const scoreSchema = z
    .number()
    .int('A nota deve ser um número inteiro.')
    .min(0, 'A nota mínima é 0.')
    .max(10, 'A nota máxima é 10.');

const feedbackSchema = z
    .string()
    .trim()
    .max(1000, 'O feedback deve possuir no máximo 1000 caracteres.');

export const createEvaluationSchema = z.object({
    skillId: z
        .number()
        .int('O ID deve ser inteiro.')
        .positive('O ID deve ser positivo.')
        .max(2147483647, 'ID inválido.'),

    score: scoreSchema,

    feedback: feedbackSchema.optional()
});

export const updateEvaluationSchema = z
    .object({
        score: scoreSchema.optional(),

        feedback: feedbackSchema.optional()
    })
    .refine(data => Object.keys(data).length > 0, 'Informe pelo menos um campo para atualização.');
