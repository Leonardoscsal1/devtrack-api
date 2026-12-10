import EvaluationRepository from '../repositories/EvaluationRepository.js';
import SkillRepository from '../repositories/SkillRepository.js';
import UserSkillRepository from '../repositories/UserSkillRepository.js';
import AppError from '../utils/AppError.js';

class EvaluationService {
    async create(userId, data) {
        const skill = await SkillRepository.findById(data.skillId);

        if (!skill) {
            throw new AppError('Habilidade não encontrada.', 404);
        }

        const userSkill = await UserSkillRepository.findByUserAndSkill(userId, data.skillId);

        if (!userSkill) {
            throw new AppError('Adicione essa habilidade ao seu perfil antes de avaliá-la.', 400);
        }

        return await EvaluationRepository.create({
            ...data,
            userId
        });
    }

    async findAll(userId) {
        return await EvaluationRepository.findAllByUser(userId);
    }

    async findById(id, userId) {
        const evaluation = await EvaluationRepository.findById(id, userId);

        if (!evaluation) {
            throw new AppError('Avaliação não encontrada.', 404);
        }

        return evaluation;
    }

    async findBySkill(userId, skillId) {
        const skill = await SkillRepository.findById(skillId);

        if (!skill) {
            throw new AppError('Habilidade não encontrada.', 404);
        }

        return await EvaluationRepository.findBySkill(userId, skillId);
    }

    async update(id, userId, data) {
        await this.findById(id, userId);

        return await EvaluationRepository.update(id, userId, data);
    }

    async delete(id, userId) {
        await this.findById(id, userId);

        await EvaluationRepository.delete(id, userId);
    }
}

export default new EvaluationService();
