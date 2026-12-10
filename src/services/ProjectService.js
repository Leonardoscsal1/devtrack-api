import ProjectRepository from '../repositories/ProjectRepository.js';
import AppError from '../utils/AppError.js';

class ProjectService {
    async create(userId, data) {
        return await ProjectRepository.create({
            ...data,
            userId
        });
    }

    async findAll(userId) {
        return await ProjectRepository.findAllByUser(userId);
    }

    async findById(id, userId) {
        const project = await ProjectRepository.findById(id, userId);

        if (!project) {
            throw new AppError('Projeto não encontrado.', 404);
        }

        return project;
    }

    async update(id, userId, data) {
        await this.findById(id, userId);

        return await ProjectRepository.update(id, userId, data);
    }

    async delete(id, userId) {
        await this.findById(id, userId);

        await ProjectRepository.delete(id, userId);
    }

    async getProgress(id, userId) {
        const project = await this.findById(id, userId);

        const totalTasks = project.tasks.length;

        const completedTasks = project.tasks.filter(task => task.status === 'COMPLETED').length;

        let progress = 0;

        if (totalTasks > 0) {
            progress = Math.round((completedTasks / totalTasks) * 100);
        }

        return {
            projectId: project.id,
            title: project.title,
            totalTasks,
            completedTasks,
            pendingTasks: totalTasks - completedTasks,
            progress
        };
    }
}

export default new ProjectService();
