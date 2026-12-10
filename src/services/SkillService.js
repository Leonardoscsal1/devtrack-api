import SkillRepository from '../repositories/SkillRepository.js';
import AppError from '../utils/AppError.js';

class SkillService {
    async create(data) {
        const existingSkill = await SkillRepository.findByName(data.name);

        if (existingSkill) {
            throw new AppError('Habilidade já cadastrada.', 409);
        }

        return SkillRepository.create(data);
    }

    async findAll() {
        return SkillRepository.findAll();
    }

    async findById(id) {
        const skill = await SkillRepository.findById(id);

        if (!skill) {
            throw new AppError('Habilidade não encontrada.', 404);
        }

        return skill;
    }
}

export default new SkillService();
