import { ZodError } from 'zod';
import AppError from '../utils/AppError.js';
import multer from 'multer';

function errorMiddleware(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof ZodError) {
        return res.status(400).json({
            message: 'Erro de validação.',
            errors: error.issues.map(issue => ({
                field: issue.path.join('.'),
                message: issue.message
            }))
        });
    }

    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            message: error.message
        });
    }

    if (error.code === 'P2002') {
        return res.status(409).json({
            message: 'Já existe um registro com esses dados.'
        });
    }

    if (error.code === 'P2025') {
        return res.status(404).json({
            message: 'Registro não encontrado.'
        });
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'JSON inválido.'
        });
    }

    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                message: 'A imagem deve possuir no máximo 5 MB.'
            });
        }

        if (error.code === 'LIMIT_UNEXPECTED_FILE') {
            return res.status(400).json({
                message: 'Envie apenas uma imagem no campo image.'
            });
        }

        return res.status(400).json({
            message: 'Erro ao realizar upload do arquivo.'
        });
    }

    console.error(error);

    return res.status(500).json({
        message: 'Erro interno do servidor.'
    });
}

export default errorMiddleware;
