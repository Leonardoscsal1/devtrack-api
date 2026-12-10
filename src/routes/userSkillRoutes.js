import { Router } from 'express';
import UserSkillController from '../controllers/UserSkillController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/', UserSkillController.create);
router.get('/', UserSkillController.findAll);
router.put('/:id', UserSkillController.update);
router.delete('/:id', UserSkillController.delete);

export default router;
