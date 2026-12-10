import { Router } from 'express';
import TaskController from '../controllers/TaskController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/:id', TaskController.findById);
router.put('/:id', TaskController.update);
router.delete('/:id', TaskController.delete);

export default router;
