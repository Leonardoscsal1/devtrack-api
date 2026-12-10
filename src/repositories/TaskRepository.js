import prisma from '../config/database.js';

class TaskRepository {
    async create(data) {
        return await prisma.task.create({
            data
        });
    }

    async findAllByProject(projectId, userId) {
        return await prisma.task.findMany({
            where: {
                projectId,
                project: {
                    userId
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }

    async findById(id, userId) {
        return await prisma.task.findFirst({
            where: {
                id,
                project: {
                    userId
                }
            }
        });
    }

    async update(id, userId, data) {
        return await prisma.task.update({
            where: {
                id,
                project: {
                    userId
                }
            },
            data
        });
    }

    async delete(id, userId) {
        return await prisma.task.delete({
            where: {
                id,
                project: {
                    userId
                }
            }
        });
    }
}

export default new TaskRepository();
