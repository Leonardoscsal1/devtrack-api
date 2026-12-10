import UploadService from '../services/UploadService.js';
import { idSchema } from '../validators/commonValidator.js';

class UploadController {
    async uploadAvatar(req, res, next) {
        try {
            const result = await UploadService.uploadAvatar(req.userId, req.file);

            return res.status(200).json({
                message: 'Foto de perfil atualizada com sucesso.',

                ...result
            });
        } catch (error) {
            next(error);
        }
    }

    async uploadProjectImage(req, res, next) {
        try {
            const projectId = idSchema.parse(req.params.id);

            const result = await UploadService.uploadProjectImage(projectId, req.userId, req.file);

            return res.status(200).json({
                message: 'Imagem do projeto atualizada com sucesso.',

                ...result
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new UploadController();
