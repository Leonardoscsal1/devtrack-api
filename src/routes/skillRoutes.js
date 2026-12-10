import { Router } from 'express';
import SkillController from '../controllers/SkillController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/', SkillController.create);
router.get('/', SkillController.findAll);
router.get('/:id', SkillController.findById);

router.delete('/:id', (req, res) => {
    return res.status(403).json({
        message: 'Operação restrita a administradores.'
    });
});

export default router;
