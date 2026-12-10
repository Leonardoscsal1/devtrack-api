import cloudinary from '../config/cloudinary.js';
import UserRepository from '../repositories/UserRepository.js';
import ProjectRepository from '../repositories/ProjectRepository.js';
import ProjectService from './ProjectService.js';
import AppError from '../utils/AppError.js';
import { fileTypeFromBuffer } from 'file-type';

class UploadService {
    async uploadImage(file, folder) {
        if (!file) {
            throw new AppError('Nenhuma imagem foi enviada.', 400);
        }

        const fileType = await fileTypeFromBuffer(file.buffer);

        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

        if (!fileType || !allowedTypes.includes(fileType.mime)) {
            throw new AppError('O conteúdo do arquivo não corresponde a uma imagem válida.', 400);
        }

        return new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder,
                    resource_type: 'image',
                    allowed_formats: ['jpg', 'jpeg', 'png', 'webp']
                },

                (error, result) => {
                    if (error || !result) {
                        console.error(
                            'Erro do Cloudinary:',
                            error?.message || 'Nenhum resultado retornado'
                        );
                        return reject(
                            new AppError('Erro ao enviar imagem para o Cloudinary.', 502)
                        );
                    }

                    resolve(result);
                }
            );

            stream.on('error', () => {
                reject(new AppError('Erro durante o envio da imagem.', 502));
            });

            stream.end(file.buffer);
        });
    }

    async removeImage(publicId) {
        try {
            await cloudinary.uploader.destroy(publicId);
        } catch {
            console.error('Erro ao remover imagem do Cloudinary.');
        }
    }

    async uploadAvatar(userId, file) {
        const user = await UserRepository.findById(userId);

        if (!user) {
            throw new AppError('Usuário não encontrado.', 404);
        }

        const result = await this.uploadImage(file, 'devtrack/avatars');

        try {
            const updatedUser = await UserRepository.updateAvatar(userId, result.secure_url);

            return {
                avatarUrl: updatedUser.avatarUrl
            };
        } catch (error) {
            await this.removeImage(result.public_id);

            throw error;
        }
    }

    async uploadProjectImage(projectId, userId, file) {
        await ProjectService.findById(projectId, userId);

        const result = await this.uploadImage(file, 'devtrack/projects');

        try {
            const project = await ProjectRepository.update(projectId, userId, {
                imageUrl: result.secure_url
            });

            return {
                projectId: project.id,
                imageUrl: project.imageUrl
            };
        } catch (error) {
            await this.removeImage(result.public_id);

            throw error;
        }
    }
}

export default new UploadService();
