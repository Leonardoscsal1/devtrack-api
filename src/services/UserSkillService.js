import UserSkillRepository from '../repositories/UserSkillRepository.js';
import SkillRepository from '../repositories/SkillRepository.js';
import AppError from '../utils/AppError.js';

class UserSkillService {
    async create(userId, data) {
        const { skillId, level } = data;

        const skill = await SkillRepository.findById(skillId);

        if (!skill) {
            throw new AppError('Habilidade não encontrada.', 404);
        }

        const existingUserSkill = await UserSkillRepository.findByUserAndSkill(userId, skillId);

        if (existingUserSkill) {
            throw new AppError('Você já possui essa habilidade.', 409);
        }

        return await UserSkillRepository.create({
            userId,
            skillId,
            level
        });
    }

    async findAll(userId) {
        return await UserSkillRepository.findAllByUser(userId);
    }

    async update(id, userId, data) {
        const userSkill = await UserSkillRepository.findById(id, userId);

        if (!userSkill) {
            throw new AppError('Habilidade do usuário não encontrada.', 404);
        }

        return await UserSkillRepository.update(id, userId, data);
    }

    async delete(id, userId) {
        const userSkill = await UserSkillRepository.findById(id, userId);

        if (!userSkill) {
            throw new AppError('Habilidade do usuário não encontrada.', 404);
        }

        await UserSkillRepository.delete(id, userId);
    }
}

export default new UserSkillService();
