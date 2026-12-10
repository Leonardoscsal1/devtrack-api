import prisma from '../config/database.js';

class SkillRepository {
    async create(data) {
        return prisma.skill.create({
            data
        });
    }

    async findAll() {
        return prisma.skill.findMany({
            orderBy: {
                name: 'asc'
            }
        });
    }

    async findById(id) {
        return prisma.skill.findUnique({
            where: { id }
        });
    }

    async findByName(name) {
        return prisma.skill.findFirst({
            where: {
                name: {
                    equals: name,
                    mode: 'insensitive'
                }
            }
        });
    }
}

export default new SkillRepository();
