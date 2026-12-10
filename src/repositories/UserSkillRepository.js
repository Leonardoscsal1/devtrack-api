import prisma from '../config/database.js';

class UserSkillRepository {
    async create(data) {
        return await prisma.userSkill.create({
            data,
            include: {
                skill: true
            }
        });
    }

    async findAllByUser(userId) {
        return await prisma.userSkill.findMany({
            where: { userId },
            include: {
                skill: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }

    async findById(id, userId) {
        return await prisma.userSkill.findFirst({
            where: {
                id,
                userId
            },
            include: {
                skill: true
            }
        });
    }

    async findByUserAndSkill(userId, skillId) {
        return await prisma.userSkill.findUnique({
            where: {
                userId_skillId: {
                    userId,
                    skillId
                }
            }
        });
    }

    async update(id, userId, data) {
        return await prisma.userSkill.update({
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
        return await prisma.userSkill.delete({
            where: {
                id,
                userId
            }
        });
    }
}

export default new UserSkillRepository();
