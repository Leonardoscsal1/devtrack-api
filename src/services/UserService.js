import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import UserRepository from '../repositories/UserRepository.js';
import AppError from '../utils/AppError.js';

class UserService {
    removePassword(user) {
        const { password: _password, ...userData } = user;
        return userData;
    }

    async register(data) {
        const { name, email, password } = data;

        const existingUser = await UserRepository.findByEmail(email);

        if (existingUser) {
            throw new AppError('E-mail já cadastrado.', 409);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await UserRepository.create({
            name,
            email,
            password: hashedPassword
        });

        return this.removePassword(user);
    }

    async login(data) {
        const { email, password } = data;

        const user = await UserRepository.findByEmail(email);

        if (!user) {
            throw new AppError('E-mail ou senha inválidos.', 401);
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            throw new AppError('E-mail ou senha inválidos.', 401);
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: '1d',
            algorithm: 'HS256'
        });

        return {
            user: this.removePassword(user),
            token
        };
    }

    async findById(id) {
        const user = await UserRepository.findById(id);

        if (!user) {
            throw new AppError('Usuário não encontrado.', 404);
        }

        return this.removePassword(user);
    }

    async update(id, data) {
        const user = await UserRepository.findById(id);

        if (!user) {
            throw new AppError('Usuário não encontrado.', 404);
        }

        if (data.email) {
            const existingUser = await UserRepository.findByEmail(data.email);

            if (existingUser && existingUser.id !== id) {
                throw new AppError('E-mail já cadastrado.', 409);
            }
        }

        const updatedUser = await UserRepository.update(id, data);

        return this.removePassword(updatedUser);
    }

    async delete(id, password) {
        const user = await UserRepository.findById(id);

        if (!user) {
            throw new AppError('Usuário não encontrado.', 404);
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            throw new AppError('Senha incorreta.', 401);
        }

        await UserRepository.delete(id);
    }
}

export default new UserService();
