import UserService from '../services/UserService.js';

import {
    registerSchema,
    loginSchema,
    updateUserSchema,
    deleteUserSchema
} from '../validators/userValidator.js';

class UserController {
    async register(req, res, next) {
        try {
            const data = registerSchema.parse(req.body);

            const user = await UserService.register(data);

            return res.status(201).json({
                message: 'Usuário cadastrado com sucesso.',
                user
            });
        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const data = loginSchema.parse(req.body);

            const result = await UserService.login(data);

            return res.status(200).json({
                message: 'Login realizado com sucesso.',
                ...result
            });
        } catch (error) {
            next(error);
        }
    }

    async findProfile(req, res, next) {
        try {
            const user = await UserService.findById(req.userId);

            return res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const data = updateUserSchema.parse(req.body);

            const user = await UserService.update(req.userId, data);

            return res.status(200).json({
                message: 'Usuário atualizado com sucesso.',
                user
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const data = deleteUserSchema.parse(req.body);

            await UserService.delete(req.userId, data.password);

            return res.status(200).json({
                message: 'Usuário excluído com sucesso.'
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new UserController();
