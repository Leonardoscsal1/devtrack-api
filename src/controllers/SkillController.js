import SkillService from '../services/SkillService.js';
import { createSkillSchema } from '../validators/skillValidator.js';
import { idSchema } from '../validators/commonValidator.js';

class SkillController {
    async create(req, res, next) {
        try {
            const data = createSkillSchema.parse(req.body);
            const skill = await SkillService.create(data);

            return res.status(201).json({
                message: 'Habilidade cadastrada com sucesso.',
                skill
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {
            const skills = await SkillService.findAll();

            return res.status(200).json(skills);
        } catch (error) {
            next(error);
        }
    }

    async findById(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);
            const skill = await SkillService.findById(id);

            return res.status(200).json(skill);
        } catch (error) {
            next(error);
        }
    }
}

export default new SkillController();
