import HistoryService from '../services/HistoryService.js';

class HistoryController {
    async findHistory(req, res, next) {
        try {
            const history = await HistoryService.findHistory(req.userId);

            return res.status(200).json(history);
        } catch (error) {
            next(error);
        }
    }

    async getSummary(req, res, next) {
        try {
            const summary = await HistoryService.getSummary(req.userId);

            return res.status(200).json(summary);
        } catch (error) {
            next(error);
        }
    }
}

export default new HistoryController();
