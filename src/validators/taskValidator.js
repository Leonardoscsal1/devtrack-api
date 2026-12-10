import { z } from 'zod';

const prioritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH']);

const taskStatusSchema = z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']);

export const createTaskSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, 'O título deve possuir pelo menos 3 caracteres.')
        .max(100, 'O título deve possuir no máximo 100 caracteres.'),

    description: z
        .string()
        .trim()
        .max(1000, 'A descrição deve possuir no máximo 1000 caracteres.')
        .optional(),

    priority: prioritySchema.default('MEDIUM'),

    status: taskStatusSchema.default('PENDING')
});

export const updateTaskSchema = z
    .object({
        title: z.string().trim().min(3).max(100).optional(),

        description: z.string().trim().max(1000).optional(),

        priority: prioritySchema.optional(),

        status: taskStatusSchema.optional()
    })
    .refine(data => Object.keys(data).length > 0, 'Informe pelo menos um campo para atualização.');
