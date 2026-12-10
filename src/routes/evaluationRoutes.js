import { Router } from 'express';
import EvaluationController from '../controllers/EvaluationController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/', EvaluationController.create);
router.get('/', EvaluationController.findAll);

router.get('/skill/:skillId', EvaluationController.findBySkill);

router.get('/:id', EvaluationController.findById);
router.put('/:id', EvaluationController.update);
router.delete('/:id', EvaluationController.delete);

export default router;
