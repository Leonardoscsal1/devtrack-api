import { z } from 'zod';

export const idSchema = z.coerce
    .number()
    .int('O ID deve ser um número inteiro.')
    .positive('O ID deve ser positivo.')
    .max(2147483647, 'ID inválido.');
