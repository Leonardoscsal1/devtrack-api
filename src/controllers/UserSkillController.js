import UserSkillService from '../services/UserSkillService.js';

import { createUserSkillSchema, updateUserSkillSchema } from '../validators/userSkillValidator.js';

import { idSchema } from '../validators/commonValidator.js';

class UserSkillController {
    async create(req, res, next) {
        try {
            const data = createUserSkillSchema.parse(req.body);

            const userSkill = await UserSkillService.create(req.userId, data);

            return res.status(201).json({
                message: 'Habilidade adicionada com sucesso.',
                userSkill
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {
            const skills = await UserSkillService.findAll(req.userId);

            return res.status(200).json(skills);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            const data = updateUserSkillSchema.parse(req.body);

            const userSkill = await UserSkillService.update(id, req.userId, data);

            return res.status(200).json({
                message: 'Nível atualizado com sucesso.',
                userSkill
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            await UserSkillService.delete(id, req.userId);

            return res.status(200).json({
                message: 'Habilidade removida com sucesso.'
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new UserSkillController();
