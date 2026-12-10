import { Router } from 'express';
import HistoryController from '../controllers/HistoryController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', HistoryController.findHistory);
router.get('/summary', HistoryController.getSummary);

export default router;
