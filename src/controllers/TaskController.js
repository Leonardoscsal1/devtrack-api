import TaskService from '../services/TaskService.js';

import { createTaskSchema, updateTaskSchema } from '../validators/taskValidator.js';

import { idSchema } from '../validators/commonValidator.js';

class TaskController {
    async create(req, res, next) {
        try {
            const projectId = idSchema.parse(req.params.id);

            const data = createTaskSchema.parse(req.body);

            const task = await TaskService.create(projectId, req.userId, data);

            return res.status(201).json({
                message: 'Tarefa cadastrada com sucesso.',
                task
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {
            const projectId = idSchema.parse(req.params.id);

            const tasks = await TaskService.findAll(projectId, req.userId);

            return res.status(200).json(tasks);
        } catch (error) {
            next(error);
        }
    }

    async findById(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            const task = await TaskService.findById(id, req.userId);

            return res.status(200).json(task);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            const data = updateTaskSchema.parse(req.body);

            const task = await TaskService.update(id, req.userId, data);

            return res.status(200).json({
                message: 'Tarefa atualizada com sucesso.',
                task
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = idSchema.parse(req.params.id);

            await TaskService.delete(id, req.userId);

            return res.status(200).json({
                message: 'Tarefa excluída com sucesso.'
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TaskController();
