import prisma from '../config/database.js';

class EvaluationRepository {
    async create(data) {
        return await prisma.evaluation.create({
            data,
            include: {
                skill: true
            }
        });
    }

    async findAllByUser(userId) {
        return await prisma.evaluation.findMany({
            where: { userId },
            include: {
                skill: true
            },
            orderBy: [{ createdAt: 'desc' }, { id: 'desc' }]
        });
    }

    async findById(id, userId) {
        return await prisma.evaluation.findFirst({
            where: {
                id,
                userId
            },
            include: {
                skill: true
            }
        });
    }

    async findBySkill(userId, skillId) {
        return await prisma.evaluation.findMany({
            where: {
                userId,
                skillId
            },
            include: {
                skill: true
            },
            orderBy: [{ createdAt: 'asc' }, { id: 'asc' }]
        });
    }

    async findHistory(userId) {
        return await prisma.evaluation.findMany({
            where: { userId },
            include: {
                skill: true
            },
            orderBy: [{ createdAt: 'asc' }, { id: 'asc' }]
        });
    }

    async update(id, userId, data) {
        return await prisma.evaluation.update({
            where: {
                id,
                userId
            },
            data,
            include: {
                skill: true
            }
        });
    }

    async delete(id, userId) {
        return await prisma.evaluation.delete({
            where: {
                id,
                userId
            }
        });
    }
}

export default new EvaluationRepository();
