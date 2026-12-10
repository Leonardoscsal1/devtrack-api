import TaskRepository from '../repositories/TaskRepository.js';
import ProjectService from './ProjectService.js';
import AppError from '../utils/AppError.js';

class TaskService {
    async create(projectId, userId, data) {
        await ProjectService.findById(projectId, userId);

        return await TaskRepository.create({
            ...data,
            projectId
        });
    }

    async findAll(projectId, userId) {
        await ProjectService.findById(projectId, userId);

        return await TaskRepository.findAllByProject(projectId, userId);
    }

    async findById(id, userId) {
        const task = await TaskRepository.findById(id, userId);

        if (!task) {
            throw new AppError('Tarefa não encontrada.', 404);
        }

        return task;
    }

    async update(id, userId, data) {
        await this.findById(id, userId);

        return await TaskRepository.update(id, userId, data);
    }

    async delete(id, userId) {
        await this.findById(id, userId);

        await TaskRepository.delete(id, userId);
    }
}

export default new TaskService();
