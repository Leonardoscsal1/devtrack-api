import prisma from '../config/database.js';

class UserRepository {
    async updateAvatar(id, avatarUrl) {
        return await prisma.user.update({
            where: {
                id
            },

            data: {
                avatarUrl
            },

            select: {
                id: true,
                avatarUrl: true
            }
        });
    }

    async create(data) {
        return await prisma.user.create({
            data
        });
    }

    async findByEmail(email) {
        return await prisma.user.findUnique({
            where: { email }
        });
    }

    async findById(id) {
        return await prisma.user.findUnique({
            where: { id }
        });
    }

    async update(id, data) {
        return await prisma.user.update({
            where: { id },
            data
        });
    }

    async delete(id) {
        return await prisma.user.delete({
            where: { id }
        });
    }
}

export default new UserRepository();
