import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';
import UserRepository from '../repositories/UserRepository.js';

async function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return next(new AppError('Token não informado.', 401));
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
        return next(new AppError('Formato de token inválido.', 401));
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    } catch {
        return next(new AppError('Token inválido ou expirado.', 401));
    }

    try {
        if (!Number.isInteger(decoded.id)) {
            throw new AppError('Token inválido.', 401);
        }

        const user = await UserRepository.findById(decoded.id);

        if (!user) {
            throw new AppError('Usuário não autenticado.', 401);
        }

        req.userId = decoded.id;

        next();
    } catch (error) {
        next(error);
    }
}

export default authMiddleware;
