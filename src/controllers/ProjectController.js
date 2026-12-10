import ProjectService from '../services/ProjectService.js';

import { createProjectSchema, updateProjectSchema } from '../validators/projectValidator.js';

import { idSchema } from '../validators/commonValidator.js';

class ProjectController {
    async create(req, res, next) {
        try {
            const data = createProjectSchema.parse(req.body);

            const project = await ProjectService.create(req.userId, data);

            return res.status(201).json({
                message: 'Projeto cadastrado com sucesso.',
                project
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {
            const projects = await ProjectService.findAll(req.userId);

            return res.status(200).json(projects);
        } catch (error) {
            next(error);
        }
    }

    async findById(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            const project = await ProjectService.findById(id, req.userId);

            return res.status(200).json(project);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            const data = updateProjectSchema.parse(req.body);

            const project = await ProjectService.update(id, req.userId, data);

            return res.status(200).json({
                message: 'Projeto atualizado com sucesso.',
                project
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            await ProjectService.delete(id, req.userId);

            return res.status(200).json({
                message: 'Projeto excluído com sucesso.'
            });
        } catch (error) {
            next(error);
        }
    }

    async getProgress(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            const progress = await ProjectService.getProgress(id, req.userId);

            return res.status(200).json(progress);
        } catch (error) {
            next(error);
        }
    }
}

export default new ProjectController();
