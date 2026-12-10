import { Router } from 'express';

import userRoutes from './userRoutes.js';
import skillRoutes from './skillRoutes.js';
import userSkillRoutes from './userSkillRoutes.js';
import projectRoutes from './projectRoutes.js';
import taskRoutes from './taskRoutes.js';
import evaluationRoutes from './evaluationRoutes.js';
import historyRoutes from './historyRoutes.js';

const router = Router();

router.get('/', (req, res) => {
    return res.status(200).json({
        message: 'DevTrack API funcionando!'
    });
});

router.use(userRoutes);

router.use('/skills', skillRoutes);

router.use('/user-skills', userSkillRoutes);

router.use('/projects', projectRoutes);

router.use('/tasks', taskRoutes);

router.use('/evaluations', evaluationRoutes);

router.use('/history', historyRoutes);

export default router;
