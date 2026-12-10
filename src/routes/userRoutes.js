import { Router } from 'express';
import UserController from '../controllers/UserController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import UploadController from '../controllers/UploadController.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = Router();

// Rotas públicas
router.post('/auth/register', UserController.register);
router.post('/auth/login', UserController.login);

// Rotas protegidas
router.get('/users/me', authMiddleware, UserController.findProfile);
router.put('/users/me', authMiddleware, UserController.update);
router.delete('/users/me', authMiddleware, UserController.delete);

router.post(
    '/users/avatar',

    authMiddleware,

    upload.single('image'),

    UploadController.uploadAvatar
);

export default router;
