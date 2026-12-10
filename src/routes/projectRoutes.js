import { Router } from 'express';
import ProjectController from '../controllers/ProjectController.js';
import TaskController from '../controllers/TaskController.js';
import UploadController from '../controllers/UploadController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/', ProjectController.create);

router.get('/', ProjectController.findAll);

router.get('/:id/progress', ProjectController.getProgress);

router.post('/:id/tasks', TaskController.create);

router.get('/:id/tasks', TaskController.findAll);

router.post(
    '/:id/image',

    upload.single('image'),

    UploadController.uploadProjectImage
);

router.get('/:id', ProjectController.findById);

router.put('/:id', ProjectController.update);

router.delete('/:id', ProjectController.delete);

export default router;
