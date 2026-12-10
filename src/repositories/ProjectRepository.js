import prisma from '../config/database.js';

class ProjectRepository {
    async create(data) {
        return await prisma.project.create({
            data
        });
    }

    async findAllByUser(userId) {
        return await prisma.project.findMany({
            where: { userId },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }

    async findById(id, userId) {
        return await prisma.project.findFirst({
            where: {
                id,
                userId
            },
            include: {
                tasks: true
            }
        });
    }

    async update(id, userId, data) {
        return await prisma.project.update({
            where: {
                id,
                userId
            },
            data
        });
    }

    async delete(id, userId) {
        return await prisma.project.delete({
            where: {
                id,
                userId
            }
        });
    }
}

export default new ProjectRepository();
