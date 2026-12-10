import EvaluationService from '../services/EvaluationService.js';

import {
    createEvaluationSchema,
    updateEvaluationSchema
} from '../validators/evaluationValidator.js';

import { idSchema } from '../validators/commonValidator.js';

class EvaluationController {
    async create(req, res, next) {
        try {
            const data = createEvaluationSchema.parse(req.body);
            const evaluation = await EvaluationService.create(req.userId, data);
            return res.status(201).json({
                message: 'Avaliação cadastrada com sucesso.',
                evaluation
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {
            const evaluations = await EvaluationService.findAll(req.userId);
            return res.status(200).json(evaluations);
        } catch (error) {
            next(error);
        }
    }

    async findById(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            const evaluation = await EvaluationService.findById(id, req.userId);
            return res.status(200).json(evaluation);
        } catch (error) {
            next(error);
        }
    }

    async findBySkill(req, res, next) {
        try {
            const skillId = idSchema.parse(req.params.skillId);

            const evaluations = await EvaluationService.findBySkill(req.userId, skillId);

            return res.status(200).json(evaluations);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            const data = updateEvaluationSchema.parse(req.body);

            const evaluation = await EvaluationService.update(id, req.userId, data);

            return res.status(200).json({
                message: 'Avaliação atualizada com sucesso.',
                evaluation
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            await EvaluationService.delete(id, req.userId);

            return res.status(200).json({
                message: 'Avaliação excluída com sucesso.'
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new EvaluationController();
