import { z } from 'zod';

const emailSchema = z.string().trim().email('E-mail inválido.').toLowerCase();

const passwordSchema = z
    .string()
    .min(6, 'A senha deve possuir pelo menos 6 caracteres.')
    .refine(
        password => Buffer.byteLength(password, 'utf8') <= 72,
        'A senha deve possuir no máximo 72 bytes.'
    );

export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, 'O nome deve possuir pelo menos 3 caracteres.')
        .max(100, 'O nome deve possuir no máximo 100 caracteres.'),

    email: emailSchema,

    password: passwordSchema
});

export const loginSchema = z.object({
    email: emailSchema,

    password: passwordSchema
});

export const updateUserSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(3, 'O nome deve possuir pelo menos 3 caracteres.')
            .max(100, 'O nome deve possuir no máximo 100 caracteres.')
            .optional(),

        email: emailSchema.optional()
    })
    .refine(data => Object.keys(data).length > 0, 'Informe pelo menos um campo para atualização.');

export const deleteUserSchema = z.object({
    password: passwordSchema
});
