import { z } from 'zod';

const projectStatusSchema = z.enum(['PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']);

export const createProjectSchema = z.object({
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

    status: projectStatusSchema.default('PLANNED'),

    repositoryUrl: z
        .string()
        .url('URL do repositório inválida.')
        .refine(url => /^https?:\/\//i.test(url), 'A URL deve utilizar HTTP ou HTTPS.')
        .optional()
});

export const updateProjectSchema = z
    .object({
        title: z.string().trim().min(3).max(100).optional(),

        description: z.string().trim().max(1000).optional(),

        status: projectStatusSchema.optional(),

        repositoryUrl: z
            .string()
            .url('URL do repositório inválida.')
            .refine(url => /^https?:\/\//i.test(url), 'A URL deve utilizar HTTP ou HTTPS.')
            .optional()
    })
    .refine(data => Object.keys(data).length > 0, 'Informe pelo menos um campo para atualização.');
